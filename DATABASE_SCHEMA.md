# Database schema and authorization

Existing `nearly_spaces` is the couple membership authority. This release preserves existing accounts, messages, Grove, games and media tables. Root shared JSON still serves older features; newer RPC-backed features retain their own pair snapshots.

| Model | Purpose / protection |
| --- | --- |
| `nearly_worlds` | One active world per space, pair snapshots, shared environment, owned collection and revision. SELECT only through member RLS; writes via RPC. |
| `nearly_world_avatars` | Avatar colors, opt-in presence/action lease. RPC-only direct access. |
| `nearly_world_props` | Validated decoration type, position and rotation. RPC-only. |
| `nearly_world_moments` | Check-ins, answers, gratitude, wishes, dates, journal and bucket notes. RPC-only; own-note deletion. |
| `nearly_world_receipts` | Space/request UUID idempotency records. No client grants. |
| `nearly_world_archives` | Previous-pair world snapshot retained privately when a new pair opens the space. No client grants. |
| `grove_state`, `grove_events` | Existing shared growth/crystals and unique reward events. Updated transactionally by server functions. |
| `nearly_chat_messages` | Existing pair-scoped messages, plus edited_at, attachment, reactions and pinned. Original hide/clear/read semantics remain. |

All new tables have RLS enabled. Intentional RPC-only tables have no client policies/grants; this is deny-by-default, not missing authorization. SECURITY DEFINER APIs have an empty search path, explicit authentication/membership checks and restricted execution. Never submit service-role credentials from the browser.

## API contracts

`nearly_world(action, payload)` supports get, environment, avatar, presence, emote, purchase, place, move, remove, moment and delete_moment. Mutations use the last server revision and a request UUID. IDs, pair membership, item prices, balances and reward amounts are derived server-side. Check-ins award 5 points per partner per UTC day; a question answered by both awards 10 points once. Seasonal transitions never change growth.

`nearly_chat_extra(action, payload)` supports edit, react, pin, sticker and attachment. Only authors can edit. Either partner may pin or react to visible messages. A message/file cannot be accessed by an unrelated or replacement partner. Sender-owned files remain accessible to their owner while they still belong to the space; deleted messages stop granting recipient file access. Previously issued signed links expire rather than being revoked immediately.

## Storage and Realtime

`grove-images` remains private (5 MB; JPEG/PNG/WebP). New private `chat-media` allows JPEG/PNG/WebP and audio WebM/MP4/Ogg up to 10 MB. Upload paths are `space/user/random-file`; policies derive current membership and ownership. Recipients require a visible current-pair message referencing the file. No public bucket and no client upsert are enabled.

Chat signed URLs last 120 seconds; Grove memory URLs last 300 seconds. Media upload succeeds before message linking. If message delivery is uncertain, the UI retains the same receipt for retry. Unlinked upload garbage collection is not yet scheduled; do not delete such objects indiscriminately.

Realtime publishes `nearly_worlds` revisions only, alongside existing chat/call/Grove publications. Presence details are returned only through the privacy-aware RPC. Realtime invalidation text is generic; private notification previews remain governed by existing preferences.

## Applied migrations

- `20261201195209_nearly_immersive_world.sql`
- `20261201195312_nearly_chat_rich_media.sql`

These version numbers were read from the hosted migration history after deployment. Matching convenience source files are `supabase/world.sql` and `supabase/chat_rich.sql`. Do not apply both copies. The CLI binary could not run in the implementation environment; migrations were applied through the connected Supabase migration API. Future work should use a linked CLI and reconcile migration history before a push.

The project security advisor still flags intentionally authenticated SECURITY DEFINER APIs and RLS-with-no-policy tables. Review those against the above RPC-only model rather than granting broad access. Leaked-password protection was already disabled; consider enabling it in Supabase Auth: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection
