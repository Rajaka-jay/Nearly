# Nearly architecture

## Preserve the application boundary

The root static app owns authentication, hash routes, chat, notifications and the WebRTC call controller. `world-link.js` wraps Home and adds date/wish/check-in routes without replacing those controllers. `immersive.css` supplies the integration layer. Script order in `index.html` remains significant.

`grove-app` is Next.js 16 / React 19 with a static export at `/Nearly/grove/`. `/world/` embeds in a same-origin iframe. Both frontends use the existing Supabase Auth storage/session; the world does not send credentials through messages. The only frame message is a whitelisted navigation request, checked against origin and active frame window. A date frame is replaced when returning Home.

`lib/supabase.ts` provides one client per document. `useWorld` isolates stale responses with an auth epoch and monotonic revisions, serializes mutations, subscribes to world revisions and polls every five seconds while visible. Network errors do not sign users out. Presence is opt-in with a 35-second server lease and a 15-second visible-page heartbeat.

## Rendering

`WorldPage` owns accessible controls, panels and graphics preferences. `WorldScene` is dynamically imported only in 3D modes. It uses Fiber, selected direct Drei imports and original Three.js procedural meshes. Eight destinations have smooth camera targeting and conventional buttons. Orbit controls support pointer/touch exploration; labelled camera controls and keyboard alternatives remain available.

Season and daylight follow a shared world timezone. Manual environment choices persist server-side. Growth derives from existing `grove_state`, never from season or browser input. The world’s six visual stages do not migrate or reset the existing five-stage Grove system. All seasonal collection items remain owned across themes.

Low mode uses replaceable existing imagery. Balanced caps DPR at 1.25 and particles at 36; High caps DPR at 1.75 and particles at 90 with bounded shadow maps. Reduced motion pauses ambient animation; hidden pages unmount the active scene and stop normal polling. Orbit controls still work without ambient motion. No external GLB/model download is necessary.

## Authoritative data

`nearly_world` derives the authenticated user and active couple, locks the space/world, checks revision numbers, validates purchases and placement, and uses UUID receipts for safe retries. Shared crystals and growth remain in Grove. Daily rewards use unique event keys. Pair replacement archives the previous world snapshot rather than revealing it to the replacement partner or destroying it.

`nearly_chat_extra` extends the existing chat protocol. Ownership, pair snapshots, hide/clear semantics and existing message receipts remain authoritative. A verified Storage object must exist before an attachment is linked. Photos/voice notes use private signed URLs; browser uploads do not carry privileged credentials.

Call signaling remains `nearly_call`. The root controller lives across page changes. Streamless remote track events now aggregate audio/video into one stream instead of replacing one with the other. Relay configuration remains in the existing Edge Function, not browser code. Reconnect limitations are documented in VIDEO_CALLS.md and TESTING.md.

## Design references

Fiber/Drei techniques inform adaptive rendering; Motion handles panels and feedback. Hallmark informs hierarchy and consistency. Magic UI, React Bits, Aceternity, Theatre.js and GSAP were considered as references. No code from unclear-license sources was copied, and GSAP/Theatre were not installed because this implementation does not require extra choreography runtimes. See THIRD_PARTY_NOTICES.md for licenses.
