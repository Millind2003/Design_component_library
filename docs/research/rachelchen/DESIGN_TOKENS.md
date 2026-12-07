# Design Tokens — Rachel Chen Aesthetic Portfolio (`rachelchen.tech`)

**Brand Style:** Warm Editorial Serif + Swiss Grotesk Portfolio with Subtle Paper Grain & Orange Cursor
**Primary Route:** `/rachelchen` (`?page=work|fun|notes|about|openai|notion|figma`)

## 1. Color Palette (`--rc-*`)

| Token | Value | Role |
|---|---|---|
| `--rc-bg` | `#ffffff` | Paper canvas background |
| `--rc-slate` / `--rc-ink-100` | `#32404f` | Primary slate-charcoal headline & body ink |
| `--rc-ink-80` | `color-mix(in srgb, #32404f 80%, transparent)` | Editorial paragraph ink |
| `--rc-ink-55` | `color-mix(in srgb, #32404f 55%, transparent)` | Secondary metadata & labels |
| `--rc-ink-45` | `color-mix(in srgb, #32404f 45%, transparent)` | Card tag text (`/ Concept 2025`) |
| `--rc-ink-40` | `color-mix(in srgb, #32404f 40%, transparent)` | Inactive sidebar nav items |
| `--rc-ink-25` | `color-mix(in srgb, #32404f 25%, transparent)` | Muted slash separators |
| `--rc-accent` | `#e65f2e` | Primary signature orange (active square `■`, cursor pill, focus) |
| `--rc-surface-muted` | `color-mix(in srgb, #32404f 4%, transparent)` | Card/sticky placeholder & composer fill |
| `--rc-surface-strong` | `color-mix(in srgb, #32404f 10%, transparent)` | Hover chips & inset frame outlines |
| `--rc-overlay-light` | `color-mix(in srgb, #ffffff 30%, transparent)` | Thumbnail hover wash |

### Guestbook Sticky Note Colors (`/notes`)
- `lavender`: `#efedf8`, `green`: `#eaf3ea`, `yellow`: `#faf6df`, `pink`: `#faeef2`, `blue`: `#e9f2f9`

## 2. Typography

- **Display / Headings (`Libre Baskerville`):**
  - `.rc-hero-headline`: `40px` mobile -> `64px` (`4rem`) desktop, `line-height: 1.25`, `letter-spacing: -0.03em`
  - Case study `h1`: `32px` -> `36px`, `line-height: 1.15`, `letter-spacing: -0.02em`
  - Case study `h2`: `28px`, `line-height: 1.2`, `letter-spacing: -0.02em`
- **Body / UI (`twkLausanne`):** `15px`, `line-height: 1.5`; card captions `14px`
- **Mono Figures (`DM Mono`):** `11px`–`12px` uppercase tracking labels in case studies

## 3. Texture & Motion

- **Paper Grain Overlay:** SVG `feTurbulence` fractalNoise (`240px` repeating background, `opacity: 0.3`, pointer-events-none)
- **Entrance Transitions:** Blurred opacity fade (`opacity: 0, filter: blur(6px)` -> `opacity: 1, filter: blur(0px)`, `300ms ease-out`)
- **Custom Cursor (desktop):** Fixed orange `10px × 10px` square + contextual action pill (`View project`, `View website`, `Copy email`, `Coming soon`)
