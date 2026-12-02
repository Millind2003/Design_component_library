# Design Tokens — Zoom Workplace Web (`app.zoom.us`) & Live Meeting Room

**Design System:** Zoom Prism Design System (`.prism-light` / Dark Mode AI Hub / VC Room Canvas)
**Observed Client Version:** Zoom Web Workplace PWA `7.2.10.3297` & Web Client `7.2.10.13179`

---

## 1. Color Tokens — Light Workplace (`body.prism-light`, `.waffle-header`)

| Token (`--zm-*`) | Source Token | Value | Role |
|---|---|---|---|
| `--zm-bg-default` | `--zoom-color-bg-default` | `#ffffff` | Header bar, left nav selected tile, modal cards, calendar body |
| `--zm-bg-neutral` | `--zoom-color-bg-neutral` | `#fcfdfd` | Subtle content canvas |
| `--zm-bg-darker` | `--zoom-color-bg-darker-neutral` | `#f1f4f6` | Header search pill (`Search (Ctrl+K)`), muted chips |
| `--zm-bg-subtler` | `--zoom-color-fill-subtler-neutral` | `#f7f9fa` | Hover surfaces, rail wash |
| `--zm-primary` | `--zoom-color-fill-primary` | `#0d6bde` | Primary CTA pills (`Upgrade`, `Redeem offer`, `Save`, `Buy now`) |
| `--zm-action-blue` | `.main__action-join` | `#0e71eb` | `Join`, `Schedule` 56×56 squircle action tiles |
| `--zm-action-orange` | `.main__action-start` | `#ff742e` | `New meeting` 56×56 orange squircle action tile |
| `--zm-primary-hover` | `--zoom-color-state-primary-hover` | `#0c60c8` | Primary hover state |
| `--zm-primary-press` | `--zoom-color-state-primary-press` | `#084085` | Primary pressed state |
| `--zm-primary-link` | `--zoom-color-text-alternative-primary` | `#0b5cff` | Interactive links |
| `--zm-toggle-selected` | `--zoom-color-toggle-button-background-selected` | `#ecf4fd` | Selected category pills, calendar today highlight |
| `--zm-text-stronger` | `--zoom-color-text-stronger-neutral` | `#222325` | Primary body & UI headings (`#232333` clock headline) |
| `--zm-text-strong` | `--zoom-color-text-strong-neutral` | `#555b62` | Navigation labels, secondary titles |
| `--zm-text-neutral` | `--zoom-color-text-neutral` | `#686f79` | Subtitles, empty state copy, captions |
| `--zm-border-subtle` | `--zoom-color-border-subtle-neutral` | `#dfe3e8` | Header `1px` rule, shortcut pills, cards |
| `--zm-border-input` | `--zoom-color-border-input` | `#c1c6ce` | Form fields, Meeting ID input |
| `--zm-danger` | Semantic danger | `#da1639` | `End Meeting for All`, muted alert accents |
| `--zm-success` | Semantic success | `#247f40` | Green encryption shield, connected status |

---

## 2. Color Tokens — Dark Mode (AI Hub, Canvas, Whiteboards, Clips, Tasks, My Notes, Meeting Room)

| Token | Value | Role |
|---|---|---|
| `--zm-dark-bg` | `#121316` | AI Hub / Canvas / My Notes primary background |
| `--zm-dark-sidebar` | `#18191d` | Left collapsible navigation panel |
| `--zm-dark-surface` | `#1f2025` | Quick-action cards, tables, My Notes panels |
| `--zm-dark-border` | `rgba(255, 255, 255, 0.1)` | Hairline borders in dark apps & room sidebars |
| `--zm-room-bg` | `#131314` | Web Meeting Room stage canvas |
| `--zm-room-bar` | `#1a1a1c` | Web Meeting Room top status & bottom footer bar |
| `--zm-ai-grad` | `#97d2ec -> #4e89ff -> #7b77f2 -> #a864e4` | AI Companion badge, prompt border, sparkle accent |

---

## 3. Typography & Radii

- **Primary Sans (`--font-zm-sans`):** `"AlmadenSans", system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", Helvetica, Arial, sans-serif` (served cleanly via local `/sites/zoom/fonts/AlmadenSans-Regular.woff2` & `AlmadenSans-SemiBold.woff2`).
- **Measured Scales:** Clock `40px/40px` (`font-weight: 600`), Tile Grid `56×56px` (`border-radius: 20px`), Shortcut Cards `height: 56px` (`border-radius: 16px`), Header `height: 64px` (`gap: 48px`), Header Upgrade Pill `height: 32px` (`border-radius: 12px`), Room Footer Buttons `height: 48px` (`min-width: 86px`, `border-radius: 8px`).
- **Elevation:** `--zm-shadow-dialog: 0 12px 24px 0 rgba(0,0,0,0.08), 0 6px 12px 0 rgba(0,0,0,0.08)`.
