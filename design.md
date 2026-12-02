# Design: Nearly

Nearly is a private shared space for two partners. Preserve the name, the
relationship features and the existing storybook artwork when extending it.

## System

- Genre: warm, playful app screens
- Theme: Nearly's existing cream, lavender, peach and sage brand
- Signature: the two cottages under one shared sky, with working destinations
- Composition: the shared world leads Home; daily prompts sit alongside it;
  local clocks support the world rather than leading the screen
- Shared controls and typography span Home, Play and the other shell routes
- Couple Grove keeps its own seasonal scene and immersive controls

## Tokens

`tokens.css` declares the shared palette, fonts, spacing, type and motion scales.
`hallmark.css` applies them after the legacy feature styles. `base.css` supplies
focus, reduced motion and horizontal-overflow safeguards without resetting game
or call layouts. Do not remove the existing feature styles during migration.

- Display: Instrument Serif, regular, for page titles and the daily question
- Body, labels, controls and activity titles: DM Sans
- Page: warm cream; supporting surfaces: warm grey and lavender
- Ink: dark plum; muted text: readable plum grey
- Accent: deep lavender for the primary action and selected navigation
- Sunrise preference: warm cream and a deeper rose brown accent
- Cards: 24px radius; controls: 12px; inline labels: 8px
- Body: 16px; labels: 14px; secondary metadata: 12px
- Primary actions: 48px minimum height; secondary targets: 44px minimum

## Controls and layout

Use one primary filled button, restrained outlined secondary buttons, visible
focus rings, and fill/ink/cursor disabled treatment. Use native form controls.
Cap the app canvas, use minmax(0,1fr) image tracks, and check at 375px wide.
Mobile uses six labelled navigation destinations in the existing bottom bar.
Avoid repeated boxed cards when divided rows or plain space express the relation.

## Motion and content

Keep UI motion to short state feedback. Honour both reduced-motion preferences.
Retain the garden's explicit pause control. Never invent progress, partner
presence, rewards, dates or saved content for design balance. Use synthetic
fixtures only during QA and exclude them from production.

## Exports

The source is `tokens.css`, `base.css` and `hallmark.css`. These are app styles,
not a replacement for Supabase policies or any feature's server validation.

## Illustrated world revision

Our World is now 2D only. Use seasonal garden artwork and a growing illustrated tree. Keep all labelled controls outside the artwork, stack sections on mobile, and use one destination grid. Do not restore a 3D scene, camera controls or competing floating navigation.
