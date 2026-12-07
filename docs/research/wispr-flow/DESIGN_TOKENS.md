# Design Tokens — wisprflow.ai

## Color Palette

| Role | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary Canvas | `--wf-lumen` | `#ffffeb` | Warm ivory global canvas, floating pill navbar base, cream FAQ answers, footer bg |
| Secondary Sand | `--wf-lumen-dark` | `#e4e4d0` | Feature sticky card (`#e4e4d0`), Security banner, Footer Product cards, FAQ answer column |
| Primary Ink / Dark Band | `--wf-vast` | `#1a1a1a` | Display & body ink, `2px` button borders, Logo wall, Testimonials band, Pricing Pro CTA button |
| Deep Forest Brand | `--wf-fathom` | `#034f46` | Top promo bar, `4x faster than typing` section, FAQ Questions rail, Notetaker accents |
| Lilac Primary CTA | `--wf-dawn` | `#f0d7ff` | Primary CTA fill (`Get started`), hand-drawn `you` underline, Pro pill tag, Steven Bartlett card |
| Coral Highlight | `--wf-flare` | `#ff6c4c` | Active step rail indicator, `"Correction identified"` pill, Free badge, Clay case study card |
| Warm Amber | `--wf-glow` | `#ffa946` | `New` pill badge, Growth badge, Alex Lieberman & Dave Gilboa testimonial cards |
| Signal Mint / Green | `--wf-mint` | `#35e095` | Elena Verna testimonial card & highlight |
| Pulse Burgundy | `--wf-pulse` | `#7f1c34` | Enterprise plan badge |

## Typography

| Role | Font Family | Stack | Weights / Notes |
| :--- | :--- | :--- | :--- |
| Display (`--wf-font-display`) | `WfGaramond` (`EB Garamond`) | `"WfGaramond", Georgia, serif` | Regular `400` + Italic `400`; negative letter spacing (`-0.03em` to `-0.05em`), tight line height `0.88–0.98` |
| Body / UI (`--wf-font-sans`) | `WfFigtree` (`Figtree`) | `"WfFigtree", Arial, sans-serif` | Weights `400`, `500`, `600`, `700`, `800` |
| Technical Mono (`--wf-font-mono`) | `WfJetBrainsMono` / `WfMonaspace` | `"WfJetBrainsMono", ui-monospace, monospace` | Eyebrow counters, audio badge tags, pricing comparison indicators |

## Type Scale

| Element | Font | Size (Desktop / Mobile) | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 | `WfGaramond` | `120px` (`7.5rem`) / `56px` | `0.86` | `-0.04em` |
| Section H2 | `WfGaramond` | `64px` (`4rem`) / `40px` | `0.95` | `-0.03em` |
| Feature Title H3 | `WfGaramond` | `40px`–`48px` | `1.05` | `-0.02em` |
| Eyebrow Tag | `WfFigtree` | `12px`–`13px` semibold | `1.2` | `0.08em` uppercase |
| Body Lead | `WfFigtree` | `18px`–`20px` | `1.4` | `-0.01em` |
| Primary Button | `WfFigtree` `600` | `15px` | `1` | `0` |

## Radii & Borders
- Signature section cards morph top & bottom radius smoothly on scroll (`0px` -> `40px` mobile / `80px` desktop via `data-corners`).
- Buttons: `border: 2px solid #1a1a1a`, `border-radius: 0.5rem` (`8px`).
- Pill switcher (`Dictation | Notetaker`), plan badges (tilted `-3deg`), and waveform dock: `9999px`.
