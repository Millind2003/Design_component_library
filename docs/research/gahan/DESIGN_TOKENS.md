# Design Tokens — `gahan.earth` (`--gn-*`)

## Palette (`:root` Figma PF26)
- `--gn-bg: #F2F2F2` — Canvas / stage background (`rgb(242, 242, 242)`)
- `--gn-ink: #282B32` — Primary charcoal ink (`rgb(40, 43, 50)`)
- `--gn-ink-muted: #82849A` — Secondary muted slate ink (`rgb(130, 132, 154)`)
- `--gn-ink-faint: #D7D8E4` — Divider dots / hairline strokes (`rgb(215, 216, 228)`)
- `--gn-accent: #EC4F10` — Signature vermilion-orange inline link & selection accent (`rgb(236, 79, 16)`)
- `--gn-line: #D9D9D9` — Case study section rules
- `--gn-surface: #FFFFFF` — White cards, trays, buttons, PIN modal

## Project Accent Palette (Up Next & Text Selection)
- `circles`: `#2F8451`
- `arkade`: `#FF653F`
- `polls`: `#2D81F7`
- `lumonote`: `#3939AF`
- `audioviz`: `#8A3F7E`

## Typography
- `--font-gn-display`: `"Clash Grotesk Variable"`, `"Clash Grotesk"`, `sans-serif` (Variable weights `200..700`, `GAHAN RAO` `32px / 32px` bold `700`)
- `--font-gn-body`: `"Brockmann"`, `system-ui`, `-apple-system`, `sans-serif` (`400`, `500`, `600`, `700`)
  - Body/intro: `16px`, `line-height: 1.4`, `letter-spacing: -0.02em`, `font-weight: 500`
  - Case study `h1`: `40px` (`32px` mobile), `font-weight: 700`, `line-height: 1.4`, `letter-spacing: -0.02em`
  - Case study `h2`: `24px` (`22px` mobile), `font-weight: 600`, `line-height: 1.4`, `letter-spacing: -0.02em`
  - Case study body: `16px`, `font-weight: 500`, `line-height: 1.6`, `letter-spacing: -0.02em`
  - Up next title: `80px` (`48px` mobile), `font-weight: 600`, `line-height: 1.2`, `letter-spacing: -0.02em`

## Motion Curves
- `--gn-spring`: 50-stop pre-baked CSS `linear(...)` spring (stiffness `140`, damping `16`, mass `1`, initial velocity `4`, `850ms`)
- `--gn-spring-capped`: Clamped opacity/blur version of `--gn-spring` (caps overshoot at `1.0`)
- `--gn-ease-out`: `cubic-bezier(0.22, 1, 0.36, 1)`
- `--gn-ease-back`: `cubic-bezier(0.34, 1.3, 0.64, 1)`
- `--gn-roll-ease`: `cubic-bezier(0.34, 1.56, 0.64, 1)` (`400ms`, `20ms * i` per-letter stagger)
