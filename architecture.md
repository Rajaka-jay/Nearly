# Nearly architecture

## Preserve the application boundary

The root static app owns authentication, hash routes, chat, notifications and the WebRTC call controller. `world-link.js` wraps Home and adds date/wish/check-in routes without replacing those controllers. `immersive.css` supplies the integration layer. Script order in `index.html` remains significant.

`grove-app` is Next.js 16 / React 19 with a static export at `/Nearly/grove/`. `/world/` embeds in a same-origin iframe. Both frontends use the existing Supabase Auth storage/session; the world does not send credentials through messages. The only frame message is a whitelisted navigation request, checked against origin and active frame window. A date frame is replaced when returning Home.

`lib/supabase.ts` provides one client per document. `useWorld` isolates stale responses with an auth epoch and monotonic revisions, serializes mutations, subscribes to world revisions and polls every five seconds while visible. Network errors do not sign users out. Presence is opt-in with a 35-second server lease and a 15-second visible-page heartbeat.

## Rendering

`WorldPage` uses a mobile-first document layout rather than floating HUD panels. `WorldGarden` composes the existing seasonal artwork and transparent tree images, optional 2D particles and saved SVG decorations. Desktop places the growth summary beside the artwork; mobile stacks it underneath. The eight destination controls form a separate responsive grid. A single settings sheet contains season/daylight/weather, motion and sound preferences. No camera controls, duplicate scene labels or graphics selector remain.

The React Three Fiber, Drei, Three.js and Three typings dependencies and the WebGL scene have been removed. Old comfort preferences are ignored. Partner profile colours render as small 2D portraits; presence remains opt-in. Server tree stages, growth and existing five-stage illustration assets remain unchanged.

Server x/z decoration coordinates are projected into the illustrated clearing without modifying their records. The collection editor still places, moves, rotates and removes decorations through the same authenticated RPC. New pieces start in separate available slots. `GardenDecoration` is shared with the original Grove; no drawing implementation is duplicated.

A same-origin, active-frame-checked panel message hides only the idle global call launcher while a world sheet is open. An active call's return control stays available. The mobile launcher is a compact labelled icon, and mobile navigation has short readable labels. Calls still live in the root document.

## Authoritative data

`nearly_world` derives the authenticated user and active couple, locks the space/world, checks revision numbers, validates purchases and placement, and uses UUID receipts for safe retries. Shared crystals and growth remain in Grove. Daily rewards use unique event keys. Pair replacement archives the previous world snapshot rather than revealing it to the replacement partner or destroying it.

`nearly_chat_extra` extends the existing chat protocol. Ownership, pair snapshots, hide/clear semantics and existing message receipts remain authoritative. A verified Storage object must exist before an attachment is linked. Photos/voice notes use private signed URLs; browser uploads do not carry privileged credentials.

Call signaling remains `nearly_call`. The root controller lives across page changes. Streamless remote track events now aggregate audio/video into one stream instead of replacing one with the other. Relay configuration remains in the existing Edge Function, not browser code. Reconnect limitations are documented in VIDEO_CALLS.md and TESTING.md.

## Design references

Motion handles panels and feedback. The earlier 3D dependency experiment was removed at the user’s request. Hallmark informs hierarchy and consistency. Magic UI, React Bits, Aceternity, Theatre.js and GSAP were considered as references. No code from unclear-license sources was copied, and GSAP/Theatre were not installed because this implementation does not require extra choreography runtimes. See THIRD_PARTY_NOTICES.md for licenses.
