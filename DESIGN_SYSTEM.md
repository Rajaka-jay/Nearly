# Nearly design system

Keep the **Nearly** wordmark and warm lavender/cream identity. Existing root tokens are in `tokens.css`; `base.css` and `hallmark.css` establish the shell. `design.md` records the earlier design decisions. The explicit immersive-world brief adds original 3D atmosphere without replacing those foundations.

World surfaces use cream `#fbf7f1`, ink `#403848`, muted text `#6b6070`, lavender accent `#71568e`, and thin `#dbd1dc` borders. Seasonal variables shift accents toward blush, sage, amber and ice blue. Glass surfaces have opaque fallback color and backdrop blur; readable panels take priority over scene detail.

Instrument Serif supplies gentle display hierarchy; DM Sans supplies body and controls. Preserve Nunito/Quicksand in the existing Grove. Use Lucide SVG controls, meaningful labels and existing optimized photo covers. Original procedural 3D geometry is replaceable through scene components; existing 2D images remain configured in `grove-app/lib/assets.ts`.

Cards and sheets use 18–28px radii, subtle shadows and comfortable spacing. Buttons have visible focus and disabled states. Mobile controls have at least 44px touch height; horizontal place navigation scrolls without page overflow. Safe areas protect bottom navigation. Essential places are reachable without manipulating the canvas.

Motion uses 220ms sheet transitions, progress interpolation and bounded ambient effects. Respect OS reduced motion and the in-app pause control. Audio starts only after a deliberate click; independent volume is personal. Decorative motion must not block chat, calls, forms or saved progress.

Do not invent partner presence, activity, names, rewards or completion states. Friendly language should invite care without missed-day guilt. Error messages stay visible and offer retry without signing users out.
