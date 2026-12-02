# Verification

## Automated checks run for this release

- Root `npm run check`: every root JavaScript file parses.
- Root `npm test`: controller/core tests and PGlite SQL integration tests for concurrent sync, games, calls, chat, media rooms, Grove, the new world and rich chat.
- `node --test tests/grove-seasons.test.mjs tests/world-ui.test.cjs`: season boundaries, motion budgets, all six world stages, shared-timezone season calculation, frame route replacement and hostile frame-message rejection. JSDOM verifies DOM/navigation behavior, not WebGL rendering.
- Grove `npm run check` and production `npm run build`: TypeScript and static-export compatibility.
- New call regression: streamless audio/video events aggregate tracks without duplicates; existing permission, cleanup, device ownership and stale-playback tests remain.
- New world SQL tests: two synthetic partners, unrelated/anonymous denial, pair replacement archives, private presence, shared environment, daily reward uniqueness, stale revisions, receipt deduplication, inventory and placements.
- New rich-chat SQL tests: own-message edits, reactions, pins, sticker retries, verified media metadata, recipient access, deletion/hide/clear and replacement-partner denial.

A live PostgreSQL transaction also tested two synthetic authenticated-role identities plus an unrelated identity against the deployed world RPC, shared settings and reward updates. It rolled back all fixture records. A separate rolled-back live transaction verified rich-chat reactions, sender-only edits and unrelated-account denial. This tests deployed SQL and role authorization; it does not test Supabase Auth login, camera devices or two actual browser sessions.

Production dependency audit (`npm audit --omit=dev`) reported zero known vulnerabilities after upgrading Zod to 4.6.7. An additional React DOM fixture verified Low-mode panel opening, focus placement and environment mutation submission. This still does not test a GPU browser.

## Illustrated 2D revision verification

The user requested removing the 3D world. The replacement was inspected in a browser with synthetic React fixtures inside the actual shell styles: phone (375px inner width), tablet (753px) and desktop (1131px). DOM bounds confirmed no horizontal overflow, a separate garden and growth summary, and a separate action grid. Both images loaded. Settings opened and returned focus on closing; changing the fixture season updated its artwork. The idle call launcher hid while a sheet was open. Mobile primary actions measured 48px tall.

These are UI fixture checks, not authenticated partner sessions. The temporary preview route is excluded from the final export. Three.js, Fiber and Drei are removed rather than retained as hidden graphics modes. Existing backend tests still cover shared state and permissions.

## Required device acceptance checklist

Use two consenting test users and a third unrelated user, never personal production messages as fixtures.

1. Sign in separately on desktop and phone; pair accounts. Confirm refresh and incoming messages do not sign either out. Verify unpairing and replacement access in the UI.
2. Open all eight world places using touch and keyboard. The illustrated garden has no 3D camera or graphics modes. Check 360px mobile, tablet and desktop with safe areas and enlarged text.
3. Save a shared season/time/weather change; see it on the partner device. Opt in/out of presence independently; confirm hidden presence remains private and leases expire.
4. Complete check-ins and the shared question concurrently; confirm daily rewards are not duplicated. Buy/place/move/remove an item; refresh and repeat from the partner device.
5. Send, reply, edit, react, pin, search, hide, clear and delete chat messages. Upload a supported image and record/review/send a voice note. Reject unsupported/oversized files. Verify storage access with unrelated and former accounts. Confirm signed URLs expire.
6. Make a real voice/video call across Wi-Fi and mobile data with the deployed TURN service. Exercise incoming/outgoing states, remote audio/video, mute, camera switch, navigation, minimize, reconnect, hangup, iOS inline playback and native PiP. Inspect connection stats and relay candidates; no simulation substitutes for this.
7. Resume existing async games after disconnect and test both turns. Try YouTube/direct media transport, buffering, seek and per-device autoplay consent. Spotify playback remains independent.
8. Enable OS reduced motion; hide/show the tab and test weak-device performance and unavailable network. Inspect frame rate, memory, battery and console errors on actual hardware.

## Known gaps

The redesign brief is broader than this release. New checkers/puzzle engines, all requested chat conveniences across full paginated history, media compression/virus inspection, video scrapbook uploads,  closed-app push and eight distinct date terrains remain future work. Existing original features have been preserved; an exhaustive manual regression has not been completed. No claim of zero bugs or full production acceptance is made.
