-- Additive RPC-only world state. Existing records and five-stage Grove are unchanged.
create schema if not exists nearly_private;
create table public.nearly_worlds(
 space_id uuid primary key references public.nearly_spaces(id) on delete cascade,
 member_a uuid not null references auth.users(id), member_b uuid references auth.users(id),
 environment jsonb not null default '{"season":"auto","time":"auto","weather":"auto"}',
 owned jsonb not null default '{"bench":1,"lantern":2,"flowers":2,"blanket":1,"frame":1}',
 revision integer not null default 0, updated_at timestamptz not null default now()
);
create table public.nearly_world_avatars(
 space_id uuid not null references public.nearly_worlds(space_id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 skin text not null default '#dfb592', outfit text not null default '#9982b5',hair text not null default '#5e4035',
 presence boolean not null default false,last_seen timestamptz,action text,action_at timestamptz,
 x numeric not null default -1,z numeric not null default 1,
 primary key(space_id,user_id)
);
create table public.nearly_world_props(
 id uuid primary key default gen_random_uuid(),space_id uuid not null references public.nearly_worlds(space_id) on delete cascade,
 kind text not null, x numeric not null check(x between -7 and 7),z numeric not null check(z between -7 and 7),
 rotation numeric not null default 0 check(rotation between 0 and 360)
);
create table public.nearly_world_moments(
 id uuid primary key default gen_random_uuid(),space_id uuid not null references public.nearly_worlds(space_id) on delete cascade,
 user_id uuid not null references auth.users(id),kind text not null,body text not null check(length(body)<=2000),
 title text not null default '' check(length(title)<=120),event_date timestamptz,
 day date not null default (now() at time zone 'UTC')::date,created_at timestamptz not null default now()
);
create unique index nearly_world_daily on public.nearly_world_moments(space_id,user_id,kind,day) where kind in ('mood','question');
create table public.nearly_world_receipts(space_id uuid not null references public.nearly_worlds(space_id) on delete cascade,request_id uuid not null,primary key(space_id,request_id));
create function nearly_private.world_member(sid uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.nearly_worlds w join public.nearly_spaces s on s.id=w.space_id where s.id=sid and (s.owner_id=(select auth.uid()) or s.partner_id=(select auth.uid())) and w.member_a=s.owner_id and w.member_b is not distinct from s.partner_id)
$$;
revoke all on function nearly_private.world_member(uuid) from public,anon;
grant usage on schema nearly_private to authenticated;
grant execute on function nearly_private.world_member(uuid) to authenticated;
alter table public.nearly_worlds enable row level security;
alter table public.nearly_world_avatars enable row level security;
alter table public.nearly_world_props enable row level security;
alter table public.nearly_world_moments enable row level security;
alter table public.nearly_world_receipts enable row level security;
revoke all on public.nearly_worlds,public.nearly_world_avatars,public.nearly_world_props,public.nearly_world_moments,public.nearly_world_receipts from public,anon,authenticated;
grant select on public.nearly_worlds to authenticated;
create policy world_pair_read on public.nearly_worlds for select to authenticated using(nearly_private.world_member(space_id));
-- Only shared configuration is published; presence and journal content never enter a broad publication.
do $$begin if exists(select 1 from pg_publication where pubname='supabase_realtime') then alter publication supabase_realtime add table public.nearly_worlds;end if;end$$;
create table public.nearly_world_archives(id uuid primary key default gen_random_uuid(),space_id uuid not null,member_a uuid not null,member_b uuid,content jsonb not null,created_at timestamptz not null default now());
alter table public.nearly_world_archives enable row level security;
revoke all on public.nearly_world_archives from public,anon,authenticated;
create function public.nearly_world(action text default 'get',payload jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
#variable_conflict use_variable
declare u uuid:=auth.uid();s public.nearly_spaces;w public.nearly_worlds;g public.grove_state;kind text;cost int;request uuid;d jsonb;did uuid;day_key date:=(now() at time zone 'UTC')::date;points int:=0;reward text;ev uuid;mi uuid;
begin
 if u is null then raise exception 'Sign in to open your world';end if;
 select * into s from public.nearly_spaces where owner_id=u or partner_id=u for update;
 if s.id is null then raise exception 'Join your couple space first';end if;
 if action is null or action not in ('get','environment','avatar','presence','emote','purchase','place','move','remove','moment','delete_moment') then raise exception 'Unknown world action';end if;
 insert into public.nearly_worlds(space_id,member_a,member_b) values(s.id,s.owner_id,s.partner_id) on conflict do nothing;
 select * into w from public.nearly_worlds where space_id=s.id for update;
 if w.member_a<>s.owner_id or w.member_b is distinct from s.partner_id then
  -- Shared content from an earlier pair is never inherited by a replacement partner.
  insert into public.nearly_world_archives(space_id,member_a,member_b,content) values(s.id,w.member_a,w.member_b,jsonb_build_object('world',to_jsonb(w),'moments',(select coalesce(jsonb_agg(t),'[]') from public.nearly_world_moments t where space_id=s.id),'props',(select coalesce(jsonb_agg(t),'[]') from public.nearly_world_props t where space_id=s.id),'avatars',(select coalesce(jsonb_agg(t),'[]') from public.nearly_world_avatars t where space_id=s.id)));
  delete from public.nearly_world_avatars where space_id=s.id;
  delete from public.nearly_world_moments where space_id=s.id;
  delete from public.nearly_world_props where space_id=s.id;
  delete from public.nearly_world_receipts where space_id=s.id;
  update public.nearly_worlds set member_a=s.owner_id,member_b=s.partner_id,environment='{"season":"auto","time":"auto","weather":"auto"}',owned='{"bench":1,"lantern":2,"flowers":2,"blanket":1,"frame":1}',revision=revision+1 where space_id=s.id returning * into w;
 end if;
 insert into public.grove_state(couple_id) values(s.id) on conflict do nothing;
 insert into public.nearly_world_avatars(space_id,user_id,x) values(s.id,u,case when u=s.owner_id then -1 else 1 end) on conflict do nothing;
 if s.partner_id is not null then insert into public.nearly_world_avatars(space_id,user_id,x) values(s.id,case when u=s.owner_id then s.partner_id else s.owner_id end,case when u=s.owner_id then 1 else -1 end) on conflict do nothing;end if;
 if action in ('environment','purchase','place','move','remove') then
  request:=(payload->>'request_id')::uuid;if request is null then raise exception 'Request ID required';end if;
  if exists(select 1 from public.nearly_world_receipts where space_id=s.id and request_id=request) then action:='get';
  elsif (payload->>'revision')::integer is distinct from w.revision then raise exception 'CONFLICT: Your partner changed the world. Refresh and try again.';end if;
 end if;
 if action='environment' then
  d:=payload->'environment';if d->>'season' is null or d->>'season' not in ('auto','spring','summer','autumn','winter') or d->>'time' is null or d->>'time' not in ('auto','sunrise','day','golden','night') or d->>'weather' is null or d->>'weather' not in ('auto','clear','rain','snow') then raise exception 'Choose a supported environment';end if;
  update public.nearly_worlds set environment=jsonb_build_object('season',d->>'season','time',d->>'time','weather',d->>'weather') where space_id=s.id;
 elsif action='avatar' then
  if coalesce(payload->>'skin','') !~ '^#[0-9a-fA-F]{6}$' or coalesce(payload->>'outfit','') !~ '^#[0-9a-fA-F]{6}$' or coalesce(payload->>'hair','') !~ '^#[0-9a-fA-F]{6}$' then raise exception 'Choose valid avatar colours';end if;
  update public.nearly_world_avatars set skin=payload->>'skin',outfit=payload->>'outfit',hair=payload->>'hair',presence=coalesce((payload->>'presence')::boolean,false),last_seen=case when (payload->>'presence')::boolean then now() else null end,action=null where space_id=s.id and user_id=u;
 elsif action='presence' then
  update public.nearly_world_avatars set last_seen=now() where space_id=s.id and user_id=u and presence;
 elsif action='emote' then
  kind:=payload->>'kind';if kind is null or kind not in ('wave','heart','sit','walk','hug') then raise exception 'Choose an avatar action';end if;
  if kind='hug' and not exists(select 1 from public.nearly_world_avatars where space_id=s.id and user_id<>u and presence and last_seen>now()-interval '35 seconds') then raise exception 'Your partner needs to share presence and be here to hug';end if;
  update public.nearly_world_avatars set action=kind,action_at=now(),last_seen=now(),x=case when kind='walk' then greatest(-6,least(6,coalesce((payload->>'x')::numeric,0))) else x end,z=case when kind='walk' then greatest(-6,least(6,coalesce((payload->>'z')::numeric,1))) else z end where space_id=s.id and user_id=u and presence;
  if not found then raise exception 'Enable presence sharing before sending an avatar action';end if;
 elsif action in ('purchase','place') then
  kind:=payload->>'kind';cost:=case kind when 'bench' then 4 when 'lantern' then 2 when 'flowers' then 2 when 'blanket' then 3 when 'swing' then 5 when 'frame' then 3 when 'pumpkin' then 3 when 'snowman' then 3 when 'kite' then 3 when 'lemonade' then 4 when 'fence' then 3 when 'statue' then 6 else null end;
  if cost is null then raise exception 'Unknown garden item';end if;
  if action='purchase' then
   select * into g from public.grove_state where couple_id=s.id for update;
   if g.love_crystals<cost then raise exception 'Not enough Love Crystals';end if;
   if coalesce((w.owned->>kind)::int,0)>=12 then raise exception 'Your collection already has twelve of this item';end if;
   update public.grove_state set love_crystals=love_crystals-cost,updated_at=now() where couple_id=s.id;
   update public.nearly_worlds set owned=jsonb_set(owned,array[kind],to_jsonb(coalesce((owned->>kind)::int,0)+1)) where space_id=s.id;
  else
   if (select count(*) from public.nearly_world_props where space_id=s.id)>=24 then raise exception 'Up to 24 decorations fit in this clearing';end if;
   if (select count(*) from public.nearly_world_props where space_id=s.id and nearly_world_props.kind=kind)>=coalesce((w.owned->>kind)::int,0) then raise exception 'This item is not available in your collection';end if;
   insert into public.nearly_world_props(space_id,kind,x,z,rotation) values(s.id,kind,coalesce((payload->>'x')::numeric,0),coalesce((payload->>'z')::numeric,3),coalesce((payload->>'rotation')::numeric,0));
  end if;
 elsif action='move' then
  update public.nearly_world_props set x=(payload->>'x')::numeric,z=(payload->>'z')::numeric,rotation=(payload->>'rotation')::numeric where id=(payload->>'id')::uuid and space_id=s.id;
  if not found then raise exception 'Decoration is no longer available';end if;
 elsif action='remove' then
  delete from public.nearly_world_props where id=(payload->>'id')::uuid and space_id=s.id;
  if not found then raise exception 'Decoration is no longer available';end if;
 elsif action='moment' then
  kind:=payload->>'kind';if kind is null or kind not in ('mood','question','gratitude','wish','date','journal','bucket') then raise exception 'Choose a supported moment';end if;
  if length(trim(coalesce(payload->>'body',''))) not between 1 and 2000 then raise exception 'Write between 1 and 2000 characters';end if;
  insert into public.nearly_world_moments(space_id,user_id,kind,body,title,event_date) values(s.id,u,kind,trim(payload->>'body'),coalesce(payload->>'title',''),nullif(payload->>'event_date','')::timestamptz) on conflict do nothing returning id into mi;
  if mi is null then raise exception 'You already shared this daily moment';end if;
  if kind='mood' then points:=5;reward:='world:mood:'||day_key;
  elsif kind='question' and s.partner_id is not null and (select count(distinct user_id) from public.nearly_world_moments where space_id=s.id and nearly_world_moments.kind='question' and day=day_key)=2 then points:=10;reward:='world:question:'||day_key;end if;
  if points>0 then
   insert into public.grove_events(couple_id,user_id,event_type,points,reward_key,metadata) values(s.id,case when kind='question' then s.owner_id else u end,'checkin',points,reward,jsonb_build_object('kind',kind)) on conflict do nothing returning id into ev;
   if ev is not null then update public.grove_state set growth_points=growth_points+points,updated_at=now() where couple_id=s.id;end if;
  end if;
 elsif action='delete_moment' then
  delete from public.nearly_world_moments where id=(payload->>'id')::uuid and space_id=s.id and user_id=u;
  if not found then raise exception 'You can remove only your own notes';end if;
 end if;
 if request is not null and action<>'get' then insert into public.nearly_world_receipts values(s.id,request);end if;
 if action in ('environment','purchase','place','move','remove','moment','delete_moment') then update public.nearly_worlds set revision=revision+1,updated_at=now() where space_id=s.id;end if;
 select * into w from public.nearly_worlds where space_id=s.id;select * into g from public.grove_state where couple_id=s.id;
 return jsonb_build_object('space_id',s.id,'user_id',u,'revision',w.revision,'environment',w.environment,'owned',w.owned,'zone',coalesce(s.data->>'zone','UTC'),'names',jsonb_build_array(coalesce(s.data->>'name','You'),coalesce(s.data->>'partner','Your partner')),'growth_points',g.growth_points,'love_crystals',g.love_crystals,'stage',case when g.growth_points>=3000 then 6 when g.growth_points>=1000 then 5 when g.growth_points>=500 then 4 when g.growth_points>=200 then 3 when g.growth_points>=50 then 2 else 1 end,'start_date',g.relationship_start_date,'now',now(),
 'prompt',(array['What small thing made you feel close to me today?','What would our perfect quiet afternoon look like?','What is a memory you want us to make next?','What did you appreciate about us this week?','What would you like a little more of together?','What is something you want me to know today?','Where would you take us if distance disappeared tonight?'])[1+((day_key-date '2026-01-01')%7+7)%7],
 'avatars',(select coalesce(jsonb_agg(jsonb_build_object('user_id',a.user_id,'name',case when a.user_id=s.owner_id then coalesce(s.data->>'name','You') else coalesce(s.data->>'partner','Your partner') end,'skin',a.skin,'outfit',a.outfit,'hair',a.hair,'presence',a.presence,'online',case when a.presence then a.last_seen>now()-interval '35 seconds' else null end,'action',case when a.presence and a.action_at>now()-interval '6 seconds' then a.action else null end,'action_at',case when a.presence then a.action_at else null end,'x',case when a.presence then a.x else case when a.user_id=s.owner_id then -1 else 1 end end,'z',case when a.presence then a.z else 1 end)),'[]') from public.nearly_world_avatars a where a.space_id=s.id and a.user_id in(s.owner_id,s.partner_id)),
 'props',(select coalesce(jsonb_agg(jsonb_build_object('id',p.id,'type',p.kind,'x',p.x,'z',p.z,'rotation',p.rotation)),'[]') from public.nearly_world_props p where p.space_id=s.id),
 'moments',(select coalesce(jsonb_agg(t),'[]') from(select * from public.nearly_world_moments where space_id=s.id order by created_at desc limit 120)t),
 'memories',(select coalesce(jsonb_agg(t),'[]') from(select id,title,note,memory_date,image_path from public.grove_memories where couple_id=s.id order by created_at desc limit 60)t));
end $$;
revoke all on function public.nearly_world(text,jsonb) from public,anon;
grant execute on function public.nearly_world(text,jsonb) to authenticated;
