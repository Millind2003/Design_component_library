# Layout Architecture — ritikgoyal.in

## Container & Grid System
- Global content width: `max-w-6xl` (`1152px`), centered `mx-auto`, horizontal padding `px-5 sm:px-8` (`20px` mobile, `32px` tablet/desktop).
- Signature asymmetric 2-column section grid above `md` (`768px`):
  - `md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-14` (`160px` rail + `56px` gap)
  - `lg:grid-cols-[13rem_minmax(0,1fr)]` (`208px` rail + `56px` gap)
- Sticky left rails (`md:sticky md:top-8 md:self-start`) hold section headings (`How I Work`, `What I'm looking for`, `Screens`) and Case Study TOC + `/case-mark.gif` + `TL;DR` button (`lg:grid-cols-[13rem_minmax(0,1fr)]`).

## Vertical Rhythm & Overflow Discipline
- Hero: min-height ~`calc(100svh - nav)` with bottom-right desktop halftone portrait anchored directly under `[data-hero-heading]`.
- `Work`: Full-bleed horizontal strips break out to viewport edges (`w-full overflow-hidden`) while titles/descriptions align inside the `max-w-6xl` column grid.
- `How I Work`: Desktop scroll track uses a sticky `h-screen` canvas stage (`2.5 * Y` scroll interpolation distance) so the text column aligns beside the shrunken desk illustration; mobile collapses smoothly without horizontal overflow.
- `Screens`: Bleeds edge-to-edge across the viewport in two `flex w-max` infinite tracks.
- `PixelSceneBand`: Full-width `400px` high canvas flush above the `1px solid #e4e2db` footer (`mt-0`).

## Responsive Breakpoints
- Mobile (`< 640px`): Single-column stacked sections, compact hamburger + `Resume` link in header, accordion principles (`01.` expanded by default, click to toggle), floating bottom `TL;DR` CTA bar on scroll.
- Tablet (`768px–1023px`): Asymmetric `10rem + 1fr` section grid, static/accordion principles.
- Desktop (`>= 1024px`): Full `13rem + 1fr` grid, all 5 principles open simultaneously, fine-pointer `HoverCursor` active, sticky desk halftone transition, hoverable lightbox zoom on `Screens`.
