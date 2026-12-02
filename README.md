# Nearly — a little world for two

Nearly is an existing private couples app, enhanced with a shared illustrated 2D world. The original messages, calls, games, memories and Couple Grove remain connected to the same Supabase project and partner memberships.

**Website:** https://rajaka-jay.github.io/Nearly/

## Open your world

Sign in with your own account, create or join your partner’s space through **Account & pairing**, then open **Our World**. Each person uses a separate account and browser session. Select a place from the clear action grid below the garden. Chat and calls remain available outside the world frame.

- Cottage: shared plans and journal.
- Relationship tree: six shared growth stages using existing shared growth points; Grove rituals remain available.
- Memory pavilion: private memory seeds, search and photos.
- Picnic meadow: schedule a date with a theme and countdown.
- Game lounge: existing synchronous and asynchronous games.
- Mailbox: messages, letters, photo sharing and voice notes.
- Stargazing hill: questions, wishes and gratitude.
- Moonlight cinema: existing YouTube/direct-media watch room and playlists.

World settings share seasons, daylight and weather between partners. The garden uses seasonal artwork, gentle optional particles and a growing illustrated tree. Controls sit outside the artwork, and the page scrolls normally on mobile. There is no WebGL view or graphics selector. Audio and presence are off until enabled. Presence sharing is independent per partner; seasonal changes never reset growth or purchased items.

## Local development

Use Node 22. The root is buildless JavaScript; `grove-app` is a statically exported Next.js React application. There is no Node backend on GitHub Pages.

```sh
npm ci
npm run check
npm test
cd grove-app
npm ci
npm run check
npm run build
cd ..
node --test tests/grove-seasons.test.mjs tests/world-ui.test.cjs
```

Serve the repository over HTTP with `/Nearly/` as the site base path, including the generated `grove/` export. `grove-app` also supports `npm run dev`; configure the development URL in Supabase Auth before testing redirects. Never open the app as a `file:` URL. See [DEPLOYMENT.md](DEPLOYMENT.md) for combined output and production configuration.

## Backend and privacy

Shared writes use authenticated PostgreSQL RPCs, not browser-trusted balances or couple IDs. RLS and restricted table grants protect couple records; media buckets are private. New versioned migrations are under `supabase/migrations/`. **Do not rerun the initial setup SQL on the existing production project.**

See [architecture.md](architecture.md), [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md), [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [TESTING.md](TESTING.md), [CHANGELOG.md](CHANGELOG.md), and [AGENTS.md](AGENTS.md). Feature notes: [chat](CHAT.md), [calls and TURN](VIDEO_CALLS.md), [games](ASYNC_GAMES.md), [watch/listen](MEDIA_ROOM.md).

## Current limits

This is an implemented upgrade, not completion of every feature in the redesign brief. The date themes are saved activity choices, not eight separate date environments. Partner portraits use the existing saved profile colours. The world displays six growth stages while existing Grove rituals retain their five-stage illustration model. Watch synchronization supports YouTube and direct media; Spotify embeds play independently.

Live cross-network calling, iOS Picture-in-Picture, microphone recording, uploads and two-account browser sessions still require the device checks in TESTING.md. Checkers, a new collaborative puzzle engine, video memories, closed-app push, scheduled private letter delivery and end-to-end encryption are not supplied by this upgrade. Existing scheduled-letter date gates are visual only. No missed-day penalties are introduced.
