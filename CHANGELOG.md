# Changelog

## 2026-12-02 — Calm illustrated world

- Removed the WebGL scene, Fiber/Drei/Three runtime dependencies and graphics/camera controls at the user's request.
- Rebuilt Our World around seasonal 2D artwork, a growing tree, shared decorative SVG props, a separate growth summary and one accessible destination grid.
- Mobile now scrolls normally; settings and optional audio/motion controls stay in one sheet. Compact mobile call controls no longer cover a navigation dock; idle calling controls hide while a world sheet is open.
- Retained shared settings, inventory, purchases, memories, check-ins, dates, privacy preferences, calls and existing backend records. No migration or data reset was needed.
- Added real-component DOM regressions for action placement, modal focus, environment saving, decoration projection and available slots. Verified mobile/desktop fixture spacing in a browser.

## 2026-12-02 — Immersive world and rich chat

- Added a lazy-loaded, explorable Fiber/Drei 3D world with original procedural cottage, relationship tree, pond/bridge, pavilion, picnic, game lounge, mailbox, cinema and stargazing destinations.
- Added shared season/daylight/weather settings, six visible growth stages, private opt-in presence, avatar colors/actions, persistent decoration collection/placements, cooperative check-in/question rewards, wishes, journal and date planning.
- Preserved root chat, calls, games, Grove and entertainment integrations. Added Low artwork fallback, graphics modes, motion pause, keyboard controls and personal ambient volume.
- Added private photo/voice chat attachments, recording review, edits, reactions, pins, loaded-media gallery and small animated stickers through a separate authenticated RPC.
- Fixed remote streamless WebRTC track aggregation and returning Home from a date frame. Added concurrency, authorization, privacy, retry and route regressions.
- Applied additive world and rich-media migrations, preserving existing accounts and data. Updated architecture, design, schema, deployment and verification documentation.
- Updated Zod from 4.1.13 to patched 4.6.7 after dependency audit; production dependency audit reports zero known vulnerabilities.
- Full redesign acceptance remains subject to the real-device, visual and network checks in TESTING.md; this release does not implement every requested future feature.
