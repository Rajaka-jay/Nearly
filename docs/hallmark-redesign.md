# Nearly design refresh

This applies Hallmark v2's app-screen redesign guidance to the existing Nearly
shell, Home composition and activity browser. It keeps the product identity and
uses its own imagery. It does not fork Hallmark's marketing website or rebuild
the application framework.

## What changed

- Home leads with the shared sky. Local clocks now sit below the scene.
- The actual daily question is its heading, with one answer action.
- The connection shortcuts use divided rows instead of three repeated cards.
- Activity images stay, with clearer titles, duration/mode labels and filters.
- Typography uses Instrument Serif and DM Sans, with larger readable metadata.
- The shared navigation, dialogs and controls use a coordinated token system.
- The existing Sunrise and reduced-motion preferences remain supported.
- A legacy mobile rule that forced the note action into a clipped 40px circle
  is explicitly overridden. Bottom navigation retains all six destinations.

No feature routes, handlers, IDs, form fields, game logic, network calls or
backend permissions were removed or replaced. The new stylesheet loads last.
Existing script order is preserved; changed asset query versions are bumped.
The Grove scene/export is not changed in this pass.

## Content adjustments

| Before | After |
| --- | --- |
| Tracked uppercase date above title | Sentence-case date after the introduction |
| Your shared sky + Our little universe | Our little universe |
| Today's daily spark + figurative heading + question | Today's Spark + the question as heading + original figurative text as supporting copy |
| A little hello / Your latest little star / When you feel like it | Existing shortcut title and description, without redundant labels |
| A date to look forward to + Make your next hello a date | Make your next hello a date |
| A little time together + What feels like us today? | What feels like us today? |
| Uppercase tagline / clock labels / external-game labels | Sentence-case equivalents |
| Decorative arrow symbols and Surprise me star | Labels retain the same destination or handler without the symbol |
| Middle-dot time-zone/name separators | Commas |

## Verification and limits

`npm run check` and the full `npm test` suite passed. The source wiring comparison
found no removed inline handlers, hrefs, IDs or form names in `ui.js`. Index links
changed only for fonts and stylesheet versions, plus the new stylesheet and meta
description. The static redesign record retained its 1/1 links, 3/3 handlers and
9/9 script hooks. These static counts do not represent every runtime control.

The new style files are checked separately using Hallmark's static app-scope
linter. The full inherited stylesheet scan is not clean: it reports legacy
literal colours, spacing and feature-specific patterns. The real movable call
window is also classified as drawn chrome by that generic linter; its controls
are an explicit product requirement. No whole-application Hallmark pass is claimed.

Browser QA uses the supported managed preview and CUA, with synthetic names and
memories and no production mutation. Checked: desktop Home/Play, narrow layout,
activity search, six navigation destinations, note navigation and dialogs.
Hallmark's Puppeteer render tier is not run because browser control in this
environment is provided through CUA. No fresh-context review is claimed.

Final static check of `hallmark.css`, `tokens.css` and `base.css`: 0 FAIL,
0 REFLEX, 0 WARN. This is a scoped result, not a full legacy-app pass.
