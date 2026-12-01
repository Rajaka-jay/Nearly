-- Extend the existing chat protocol without changing its text, hide, clear or receipt actions.
alter table public.nearly_chat_messages add column edited_at timestamptz,add column attachment jsonb,add column reactions jsonb not null default '{}',add column pinned boolean not null default false;
create function public.nearly_chat_extra(action text,payload jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid();s public.nearly_spaces;peer uuid;m public.nearly_chat_messages;r jsonb;reaction text;path text;meta jsonb;kind text;caption text;
begin
 if u is null then raise exception 'Sign in to chat';end if;
 select * into s from public.nearly_spaces where owner_id=u or partner_id=u for share;
 if s.id is null or s.partner_id is null then raise exception 'Connect your accounts first';end if;
 peer:=case when s.owner_id=u then s.partner_id else s.owner_id end;
 perform pg_advisory_xact_lock(hashtextextended('nearly-chat:'||s.id::text,0));
 if action in ('attachment','sticker') then
  if action='attachment' then
   path:=payload->>'path';if split_part(path,'/',1)<>s.id::text or split_part(path,'/',2)<>u::text or path is null or length(path)>250 then raise exception 'Invalid private file path';end if;
   select metadata into meta from storage.objects where bucket_id='chat-media' and name=path;
   if meta is null or coalesce((meta->>'size')::bigint,0)>10485760 then raise exception 'Upload a supported file up to 10 MB first';end if;
   kind:=case when meta->>'mimetype' in ('image/jpeg','image/png','image/webp') then 'image' when meta->>'mimetype' in ('audio/webm','audio/mp4','audio/ogg') then 'audio' else null end;
   if kind is null then raise exception 'Unsupported chat media type';end if;
   caption:=coalesce(nullif(trim(payload->>'body'),''),case kind when 'image' then 'Photo' else 'Voice message' end);
  else
   if payload->>'sticker' not in ('heart','hug','sparkle') or payload->>'sticker' is null then raise exception 'Choose a supported sticker';end if;
   caption:=case payload->>'sticker' when 'heart' then 'A little love for you' when 'hug' then 'A little hug for you' else 'A little light for you' end;
  end if;
  r:=public.nearly_chat('send',payload||jsonb_build_object('body',caption));
  select * into m from public.nearly_chat_messages where id=(r->>'id')::uuid for update;
  if m.attachment is not null then return to_jsonb(m);end if;
  update public.nearly_chat_messages set attachment=case when action='sticker' then jsonb_build_object('type','sticker','sticker',payload->>'sticker') else jsonb_build_object('type',kind,'path',path,'mime',meta->>'mimetype','size',meta->>'size') end where id=m.id returning * into m;return to_jsonb(m);
 end if;
 select * into m from public.nearly_chat_messages where id=(payload->>'id')::uuid and space_id=s.id and ((sender_id=u and recipient_id=peer) or(sender_id=peer and recipient_id=u)) and deleted_at is null for update;
 if m.id is null or exists(select 1 from public.nearly_chat_hidden where message_id=m.id and user_id=u) or m.seq<=coalesce((select cleared_seq from public.nearly_chat_preferences where space_id=s.id and user_id=u and peer_id=peer),0) then raise exception 'Message is unavailable';end if;
 if action='edit' then
  if m.sender_id<>u then raise exception 'You can edit only your own messages';end if;
  caption:=trim(payload->>'body');if caption is null or length(caption) not between 1 and 4000 then raise exception 'Write between 1 and 4000 characters';end if;
  update public.nearly_chat_messages set body=caption,edited_at=now() where id=m.id returning * into m;
 elsif action='react' then
  reaction:=payload->>'reaction';if reaction is null or reaction not in ('heart','smile','hug','sparkle') then raise exception 'Choose a reaction';end if;
  update public.nearly_chat_messages set reactions=case when reactions->>u::text=reaction then reactions-u::text else jsonb_set(reactions,array[u::text],to_jsonb(reaction)) end where id=m.id returning * into m;
 elsif action='pin' then update public.nearly_chat_messages set pinned=coalesce((payload->>'pinned')::boolean,false) where id=m.id returning * into m;
 else raise exception 'Unknown chat action';end if;
 return to_jsonb(m);
end $$;
revoke all on function public.nearly_chat_extra(text,jsonb) from public,anon;
grant execute on function public.nearly_chat_extra(text,jsonb) to authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('chat-media','chat-media',false,10485760,array['image/jpeg','image/png','image/webp','audio/webm','audio/mp4','audio/ogg']) on conflict(id) do nothing;
-- Space records have no direct grants, so the narrowly-scoped storage helper derives membership itself.
create function nearly_private.chat_upload_owner(path text) returns boolean language sql stable security definer set search_path='' as $$select split_part(path,'/',2)=(select auth.uid())::text and exists(select 1 from public.nearly_spaces s where s.id::text=split_part(path,'/',1) and (s.owner_id=(select auth.uid()) or s.partner_id=(select auth.uid())))$$;
create function nearly_private.chat_file_read(path text) returns boolean language sql stable security definer set search_path='' as $$select nearly_private.chat_upload_owner(path) or exists(select 1 from public.nearly_chat_messages m where m.attachment->>'path'=path and m.deleted_at is null and nearly_private.chat_member(m.space_id,m.sender_id,m.recipient_id) and not exists(select 1 from public.nearly_chat_hidden h where h.message_id=m.id and h.user_id=(select auth.uid())) and m.seq>coalesce((select cleared_seq from public.nearly_chat_preferences p where p.space_id=m.space_id and p.user_id=(select auth.uid()) and p.peer_id=case when m.sender_id=(select auth.uid()) then m.recipient_id else m.sender_id end),0))$$;
revoke all on function nearly_private.chat_upload_owner(text),nearly_private.chat_file_read(text) from public,anon;
grant execute on function nearly_private.chat_upload_owner(text),nearly_private.chat_file_read(text) to authenticated;
create policy chat_media_insert on storage.objects for insert to authenticated with check(bucket_id='chat-media' and nearly_private.chat_upload_owner(name));
create policy chat_media_read on storage.objects for select to authenticated using(bucket_id='chat-media' and nearly_private.chat_file_read(name));
create policy chat_media_delete on storage.objects for delete to authenticated using(bucket_id='chat-media' and nearly_private.chat_upload_owner(name));
