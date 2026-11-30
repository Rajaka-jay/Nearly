# Couple Grove seasons

The calendar follows the device's **local date**, with spring March–May, summer
June–August, autumn September–November, and winter December–February. It refreshes
every minute, including across midnight. This is a decorative calendar, not a
live weather service or a claim about local Sri Lankan weather.

Open Scene appearance → Preview season to try a season. Choose Automatic or
Return to today to follow the calendar again. Preview is component state only:
it is not stored in Supabase or localStorage, and cannot change points, goals,
memories, inventory or tree stage. The old saved season mood is intentionally
ignored. Partners with different local dates can see different seasonal scenes.

- Artwork: four replaceable images in `lib/assets.ts`, all mounted and decoded
  with a 3-second opacity crossfade. Cache-ready images are detected on mount.
  A failed image keeps the original glade background and shows a reload notice.
- Animation: `SeasonParticles` owns one canvas. Petals drift and rotate, summer
  fireflies pulse, autumn leaves tumble with gusts, winter snow uses three depths
  and sizes. Butterflies visit spring and summer daytime gardens.
- Budget: 22 particles below 600 CSS px; 38 below 1000; otherwise 60. Device pixel
  ratio is capped at 2. Loops stop while hidden/offscreen. Pausing or system
  reduced motion clears particles. Reduced motion also removes crossfades.
- Light: independent sunrise/day/golden-hour/dusk/night overlay, image brightness,
  and brighter cottage/lantern glows after sunset. Tree stage remains server-owned.
- Palette: `app/seasons.css` declares surface, border, accent and progress tokens
  on `data-grove-season` and themes the entire Grove including sidebar cards.
- Audio: locally synthesized, quiet soundscapes via Web Audio. Spring has birds
  (crickets after dark), summer has crickets, autumn stronger filtered wind, winter
  a very quiet low breeze. Seasonal soundscapes fade over 3 seconds. No autoplay,
  external media, recordings or audio downloads. Mute remains available; hiding
  the tab stops sound and requires explicitly turning it on again.

Validation: `node --test tests/grove-seasons.test.mjs` (requires Grove npm ci)
checks all month boundaries, leap years, daylight boundaries and particle caps.
Desktop and a 390×844 iframe fixture were checked for cached image loading,
3-second transitions, preview/reset, theme tokens, sound toggle and pause/resume.
The synthetic preview route is excluded from the release.

Seasonal shops, new reward tasks, anniversary split skies, postcards and memory
season history are future features; this update implements the rendering,
calendar, preview, audio and accessibility system without changing shared data.
