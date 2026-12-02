# Immersive redesign status

Current direction: an illustrated 2D world. The 3D scene and its dependencies were removed at the user’s request. Shared backend features remain intact.

This release upgrades the existing application. It does not claim every item in the full redesign brief has passed production acceptance.

| Phase | Implemented and checked | Remaining work |
| --- | --- | --- |
| 1. Audit | Existing root/Next architecture, routes, Auth, SQL, RLS, Storage, Realtime and call/game controllers inspected. Streamless call-track bug reproduced in a regression test. | Complete real-device reproduction of reported network/session issues. |
| 2. Design system | Nearly branding retained; shared world surfaces, responsive panels, conventional navigation and accessible controls added. | Visual review of every legacy page and native keyboard/safe-area behavior on devices. |
| 3. Our World | Seasonal illustrated garden, one destination grid, six shared growth stages, 2D portraits and optional presence. | Continued artwork polish and accessible shared activities; 3D is outside the current design direction. |
| 4. Communication/memories | Private photo/voice chat, review-before-send, edits, reactions, pins, loaded-media gallery, call-track fix and scrapbook styling. | Real microphone/upload/call tests, full-history media indexing, video memories, calendar album browsing and privacy-aware account deletion flow. |
| 5. Games/entertainment/dates | Existing game engines and watch/listen controllers retained; new world destinations and persisted date themes/countdowns connect to them. | New checkers/collaborative-puzzle engines and eight independently rendered date environments. |
| 6. Shared customization | Server-priced collection, purchases, placement/rotation/removal, shared growth and daily cooperative rewards. | Direct scene dragging/collision placement and unifying 3D placements with the older Grove's separate 2D layout coordinates. |
| 7. Data/reliability | Additive deployed migrations, private storage, restricted RPCs, pair snapshots for new world/chat records, revision/idempotency checks and stale-session guards. | Exhaustive two-browser Auth/Realtime/Storage regression and deliberate review of older shared-document retention semantics. |
| 8. Performance/accessibility | No WebGL engine; bounded optional 2D particles, personal audio/motion controls and normal-flow responsive layout. | Actual mobile frame-time/battery/memory profiling and assistive-technology review. |
| 9. Verification/release | Root automated tests, TypeScript, static production build, SQL isolation tests, DOM route/control tests and dependency audit passed locally. | Final Pages workflow and device checklist in TESTING.md. |

Existing scheduled letters retain their visual date gate. Closed-app push, end-to-end encryption and WhatsApp-equivalent iOS background calls are not claimed. Existing user content was not reset. See TESTING.md for evidence and DEPLOYMENT.md for rollout/rollback.
