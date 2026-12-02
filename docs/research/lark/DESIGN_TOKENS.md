# Design Tokens — Lark Suite & Video Conferencing (`fjpcraolz3nh.jp.larksuite.com` + `vc-jp.larksuite.com`)

**Brand / Design System:** Lark Universe Design (`ud-*`, `--Vnext-*`, `--vctoken-*`, extracted from local `C:\Users\DELL\AppData\Local\Lark\app\webcontent\messenger-vc\css\` and live Chrome computed styles)
**Inspection Scope:** Lark Web Dark Shell (Messenger, Contacts, Tasks, Search), Lark Light Workspace Apps (Calendar, Docs/Drive), and Lark VC Pre-Join + Live Meeting Room (`vc-jp.larksuite.com/j/279856839`, `/w/meeting/279856839`)

---

## 1. Color Palette — Dark Theme (Shell, Messenger, Contacts, Tasks, Search)

| Token (`--lk-*`) | Universe Token | Hex / Value | Role |
|---|---|---|---|
| `--lk-rail-bg` | `--bg-nav-rail` | `#465069` | Primary outer navigation rail & shell outer padding backdrop (`6px 6px 6px 0`) |
| `--lk-banner-bg` | `--banner-info` | `#194294` | Top notification info banner (`40px` height) |
| `--lk-bg-base` | `--bg-base` / `--N00` | `#0a0a0a` | Base canvas background |
| `--lk-bg-content` | `--bg-content-base` | `#121212` | Secondary panel canvas |
| `--lk-bg-body` | `--bg-body` / `--N50` | `#1a1a1a` | Primary content body, Messenger empty/thread panel |
| `--lk-bg-subnav` | `--bg-sub-navigation` | `#262626` | Chats list column, filter/subnav cards |
| `--lk-bg-header` | `--Vnext-bg-content-header` | `#222222` | Thread/view header bar |
| `--lk-bg-float` | `--bg-float` / `--N100` | `#292929` | Modals, popovers, dropdowns, floating search |
| `--lk-bg-filler` | `--bg-filler` / `--N200` | `#373737` | Input wells, subtle hover fills, secondary buttons |
| `--lk-border` | `--line-border-component` | `#434343` (`--N300`) | Card/drawer/input hairline borders |
| `--lk-border-subtle` | `--line-divider-default` | `rgba(235, 235, 235, 0.12)` | Internal section dividers |
| `--lk-text-title` | `--N900` | `#ebebeb` | Primary headings & message copy |
| `--lk-text-secondary` | `--N600` | `#a6a6a6` | Subtitles, preview lines, metadata labels |
| `--lk-text-muted` | `--N500` | `#757575` | Timestamps, disabled text, placeholders |
| `--lk-primary` | `--primary-fill-default` | `#3370eb` / `#3370ff` | Primary CTA buttons, toggles, badges |
| `--lk-primary-text` | `--primary-content-default` | `#4c88ff` | Active links, selected tab labels, outline hover |
| `--lk-fill-selected` | `--fill-selected` | `rgba(76, 136, 255, 0.15)` | Active chat row, active sidebar tab |
| `--lk-fill-active` | `--fill-active` | `rgba(76, 136, 255, 0.2)` | Pressed / emphasized selection fill |
| `--lk-bot-bg` | `--tag-bot` | `#fcd456` | `BOT` badge fill (with `#1f2329` text) |
| `--lk-danger` | `--function-danger-fill` | `#d14642` | Hangup button, muted-icon alert accent |
| `--lk-success` | `--function-success-fill` | `#51ba43` | Signal strength bars, connected status dot |

---

## 2. Color Palette — Light Theme (Calendar & Docs / Drive)

| Token (`--lk-light-*`) | Universe Token | Hex / Value | Role |
|---|---|---|---|
| `--lk-light-bg-base` | `--bg-base` | `#f2f3f5` | Page canvas around cards |
| `--lk-light-bg-body` | `--bg-body` | `#ffffff` | Main schedule grid / Docs file table |
| `--lk-light-bg-content` | `--bg-content-base` | `#f8f9fa` | Header bands & table hover state |
| `--lk-light-bg-subnav` | `--bg-sub-navigation` | `#f5f6f7` | Calendar left mini-sidebar, Docs sidebar |
| `--lk-light-text-title` | `--text-title` | `#1f2329` | Primary headings & file titles |
| `--lk-light-text-caption` | `--text-caption` | `#646a73` | Secondary descriptions & metadata |
| `--lk-light-primary` | `--primary-fill-default` | `#1456f0` | Primary Docs `New` CTA |
| `--lk-cal-active` | Calendar active accent | `#336df4` | Selected day circle, active `Day|Week|Month` state |
| `--lk-cal-active-bg` | Calendar selected fill | `#f0f4ff` | Today column / selected calendar item tint |
| `--lk-light-border` | `--line-border-card` | `#dee0e3` | Card & grid cell `1px` borders |
| `--lk-cal-now-line` | Live time indicator | `#f54a45` | Current-time horizontal line + dot |

---

## 3. VC Meeting Room Specific Tokens (`--lk-vc-*`)

| Token | Universe Token | Value | Role |
|---|---|---|---|
| `--lk-vc-stage-bg` | Video room canvas | `#0a0a0a` | Stage backdrop |
| `--lk-vc-topbar-bg` | Header overlay | `#1a1a1a` | Top bar (`40px` height) |
| `--lk-vc-tile-bg` | `--vctoken-meetin-bg-video-off` | `#242424` | Video-off participant tile surface |
| `--lk-vc-cam-off` | `--vctoken-meeting-bg-cam-off` | `#1f1f1f` | Sidebar & card surface |
| `--lk-vc-btn-bg` | `--vctoken-meeting-btn-bg-toolbar` | `#292929` | Toolbar button fill (`32px` height, `6px` radius) |
| `--lk-vc-host-bg` | `--vctoken-meeting-bg-host` | `rgba(117, 117, 117, 0.85)` | `Host` pill badge |
| `--lk-vc-bubble-grey` | `--vctoken-meeting-bg-chat-bubbles-grey` | `rgba(235, 235, 235, 0.08)` | Nameplate pill & chat message bubbles |
| `--lk-vc-hangup` | End meeting button | `#d14642` | Rounded pill/button hangup control |

---

## 4. Typography & Shape

- **Primary Font Stack (`--font-lk-sans`):** `"RobotoMedium", "LarkEmojiFont", "LarkChineseQuote", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Tahoma, "PingFang SC", "Microsoft Yahei", Arial, sans-serif` (served locally via `@font-face` `/sites/lark/fonts/Roboto-Medium.ttf` for key weight 500 metrics).
- **Monospace:** `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` for numeric meeting IDs (`279 856 839`), elapsed timer (`03:01`), and telemetry bitrate/latency (`123 ms`).
- **Radii:**
  - Shell content frame (`.appLayout-content`): `10px` top-left/bottom-left rounded window inside `#465069` rail frame
  - VC Toolbar buttons & inputs: `6px`
  - VC Participant tiles & Modals: `10px`–`12px`
  - Badges / Search pills / Rail icon active square: `6px`–`8px` (or `9999px` for status pills)
