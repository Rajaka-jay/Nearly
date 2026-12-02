# Nearly design system

Keep the **Nearly** wordmark and warm lavender/cream identity. Existing root tokens are in `tokens.css`; `base.css` and `hallmark.css` establish the shell. `design.md` records the earlier design decisions. The explicit immersive-world brief originally added a 3D experiment, now replaced with a quiet illustrated 2D garden without replacing those foundations.

World surfaces use cream `#fbf7f1`, ink `#403848`, muted text `#6b6070`, lavender accent `#71568e`, and thin `#dbd1dc` borders. Seasonal variables shift accents toward blush, sage, amber and ice blue. Glass surfaces have opaque fallback color and backdrop blur; readable panels take priority over scene detail.

Instrument Serif supplies gentle display hierarchy; DM Sans supplies body and controls. Preserve Nunito/Quicksand in the existing Grove. Use Lucide SVG controls, meaningful labels and existing optimized photo covers. Seasonal artwork and illustrated trees remain replaceable and configured in `grove-app/lib/assets.ts`.

Cards and sheets use 18–28px radii, subtle shadows and comfortable spacing. Buttons have visible focus and disabled states. Mobile controls have at least 44px touch height; horizontal place navigation scrolls without page overflow. Safe areas protect bottom navigation. Essential places are reachable without manipulating the canvas.

Motion uses 220ms sheet transitions, progress interpolation and bounded ambient effects. Respect OS reduced motion and the in-app pause control. Audio starts only after a deliberate click; independent volume is personal. Decorative motion must not block chat, calls, forms or saved progress.

Do not invent partner presence, activity, names, rewards or completion states. Friendly language should invite care without missed-day guilt. Error messages stay visible and offer retry without signing users out.

The 2D world uses a single artwork panel and a separate growth summary. Put destinations in one action grid below the scene. Never overlay full text buttons, camera controls, stats cards or duplicate docks on the tree. Mobile stacks sections in document flow; desktop uses a main garden and a narrow summary column. Keep the idle call launcher compact and hide it while a world sheet is open; preserve active-call controls.
