# Design Tokens — ritikgoyal.in

## Color Palette

| Role | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| Canvas / Paper | `--rg-paper` | `#fafcfd` | Global background, pill text, sticky label plate |
| Primary Ink | `--rg-ink` | `#1c1b17` | Display headings, active links, TL;DR kept text, borders |
| Body Muted | `--rg-muted` | `#5d5a51` | Intro copy, descriptions, accordion metadata |
| Secondary Body / Nav | `--rg-casebody` | `#6b6b67` | Header nav items, case study body, footer copy |
| Hairline Border | `--rg-hairline` | `#e4e2db` | Card borders, footer divider, sidebar divider |
| Brand Accent | `--rg-accent` | `#0a3bae` | Bayer halftone dots, cursor dot/pill, typewriter word & caret, pixel skyline/cyclist, TL;DR active fill, audio pill |

## Typography

| Role | Font Family | Stack | Weights / Notes |
| :--- | :--- | :--- | :--- |
| Display (`--rg-font-display`) | `RgDisplayPatch` + `RgTiempos` | `"RgDisplayPatch", "RgTiempos", Georgia, serif` | 400 / 500; glyph patch covers `₹` and arrow characters `←↑→↓` |
| Body (`--rg-font-body`) | `RgFigtree` | `"RgFigtree", system-ui, sans-serif` | Variable `300 900`; body 17px–20px |
| Mono Label (`--rg-font-label`) | `RgMonoLabel` | `"RgMonoLabel", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | Geist Mono Caps; used uppercase with `0.05em` tracking at `12px`–`15px` |
| Pixel (`--rg-font-pixel`) | `RgPixelOperator` | `"RgPixelOperator", ui-monospace, monospace` | 400; 16px in speech bubble & audio pill |

## Type Scale

| Context | Font | Size (Desktop / Mobile) | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 | `display` | `60px` (`3.75rem`) / `34px` (`2.125rem`) | `1.08` / `1.14` | `-0.01em` |
| Hero Subcopy | `body` | `20px` (`1.25rem`) / `17px` | `1.625` | `0` |
| Section H2 | `display` | `24px` (`1.5rem`) | `1.375` | `0` |
| Principle H3 | `display` | `22px` (`1.375rem`) / `19px` | `1.375` | `0` |
| Eyebrow / Tag | `label` | `13px` (`0.8125rem`) bold | `1` | `0.05em` uppercase |
| Cursor Pill | `label` | `12px` (`0.75rem`) | `1` | `0.05em` uppercase |
| TL;DR Button | `label` | `15px` (`0.9375rem`) | `1` | `0.05em` uppercase |
| Case Study Body | `body` | `17px` (`1.0625rem`) | `1.65` | `0` |

## Elevations & Radii
- Card media border: `1px solid var(--rg-hairline)`, sharp `0px` radius, subtle shadow `0 1px 12px rgba(28, 27, 23, 0.07)`.
- Custom cursor & floating audio pill: full pill `rounded-full` (`9999px`) in `#0a3bae` with `#fafcfd` foreground.
- Pixel skyline sprites & dialog modals: crisp `image-rendering: pixelated` on pixel art canvas; sharp `1px solid #e4e2db` buttons on `bg-[#fafcfd]`.
