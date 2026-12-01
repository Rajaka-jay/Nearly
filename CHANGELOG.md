# Changelog

## 2026-12-02 — Immersive world and rich chat

- Added a lazy-loaded, explorable Fiber/Drei 3D world with original procedural cottage, relationship tree, pond/bridge, pavilion, picnic, game lounge, mailbox, cinema and stargazing destinations.
- Added shared season/daylight/weather settings, six visible growth stages, private opt-in presence, avatar colors/actions, persistent decoration collection/placements, cooperative check-in/question rewards, wishes, journal and date planning.
- Preserved root chat, calls, games, Grove and entertainment integrations. Added Low artwork fallback, graphics modes, motion pause, keyboard controls and personal ambient volume.
- Added private photo/voice chat attachments, recording review, edits, reactions, pins, loaded-media gallery and small animated stickers through a separate authenticated RPC.
- Fixed remote streamless WebRTC track aggregation and returning Home from a date frame. Added concurrency, authorization, privacy, retry and route regressions.
- Applied additive world and rich-media migrations, preserving existing accounts and data. Updated architecture, design, schema, deployment and verification documentation.
- Updated Zod from 4.1.13 to patched 4.6.7 after dependency audit; production dependency audit reports zero known vulnerabilities.
- Full redesign acceptance remains subject to the real-device, visual and network checks in TESTING.md; this release does not implement every requested future feature.
