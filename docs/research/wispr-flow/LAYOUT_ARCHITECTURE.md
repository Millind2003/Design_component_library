# Layout Architecture — wisprflow.ai

## Container & Spacing Rhythm
- Centered floating header max width: `57rem` (`912px`), `top: 1.5rem` over content (`z-50`).
- Main containers: `max-w-[78rem]` (`1248px`) with generous desktop side padding (`px-6 md:px-10`).
- Full-bleed rounded contrast sections stack vertically like tactile cards:
  1. `#ffffeb` Hero ->
  2. `#1a1a1a` Logo Wall (`rounded-[40px]` / `[80px]`) ->
  3. `#034f46` `4x faster` Forest Teal Band ->
  4. `#ffffeb` `How It Works` -> `Features` -> `Privacy Banner (#e4e4d0)` -> `Canto-2` ->
  5. `#1a1a1a` `Testimonials` Band ->
  6. `#ffffeb` `FAQs` (`#034f46` + `#e4e4d0` split card) -> `Final Runner CTA` -> `Footer (#e4e4d0` cards + `#ffffeb` sitemap + oversized `Flow` wordmark).

## Key Grid Systems
- `How It Works`: 3-column desktop grid (`14rem 1fr 18rem`) aligning left step tabs, center vertical phone/app card, and right narrative description.
- `Feature Showcase`: Asymmetric 2-column grid (`minmax(0, 1.05fr) minmax(0, 1fr)`) with `md:sticky md:top-28` left sandbox card.
- `Pricing`: 4-column card grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) with negative-top-offset tilted (`-rotate-3`) category pill badges (`Free`, `Pro`, `Growth`, `Enterprise`).
- `Footer`: 2-card top product showcase + 4-column link grid (`GET STARTED`, `PROFESSIONALS`, `RESOURCES`, `COMPANY`) + edge-to-edge SVG `Flow` wordmark (`viewBox` scaled full width).
