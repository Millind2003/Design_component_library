# Component Inventory — Lark Suite

## 1. Shell Chrome
- **`NotificationBanner`**: Full-width `40px` height `#194294` bar with notification notice & `"Turn on notifications"` CTA + dismiss `×`.
- **`LarkRail`**: `60px` vertical navigation rail on `#465069` containing:
  - Top user avatar circle (`32px` purple silhouette), `+` quick create button, `Search` (`Ctrl+K`) button
  - App navigation items with tooltip/label: `Messenger`, `Meetings`, `Calendar`, `Docs`, `Contacts`, `Email` (workspace disabled state with badge), `Tasks`, `More [M]`
  - Bottom utility: `Download Lark` desktop prompt icon + responsive mobile drawer trigger.

## 2. Messenger Components
- **`MessengerView`**:
  - Collapsible `Filter` panel (`All`, `Unread`, `Flags`, `@Mentions`, `Muted`, `Archived`) + `Edit` trigger.
  - `Chats` list (`280px` width, `#262626`) with avatar, `BOT` badge (`#fcd456`), timestamp, unread indicator, active tint `rgba(76,136,255,0.15)`.
  - Empty state centered stack (`"Your every idea sparkles"`) with workflow/lark mark.
  - Active thread header (`#222222`) + rich `Lark Solution Consultant - AI Agent` welcome card with prompt chips and live message composer (`Send`).
  - `EditFilterModal` & `ChatSettingsDrawer` overlays.

## 3. Meetings & Live VC Room Components
- **`MeetingsLandingView`**: Logged-in VC dashboard (`vc-jp.larksuite.com`) + `PreJoinCard` (`/j/279856839`) with dark slate blur backdrop, Lark SVG logo, `English` selector, `"How do you want to join your video meeting?"`, `Download Lark`, `Join On This Browser`, and legal footer.
- **`MeetingRoomView`**:
  - **Top Bar (`40px`)**: `Meeting Details` (`109×23` trigger -> popover), monospace call timer (`03:01`), green 4-bar signal indicator (hover tooltip `"Show network details"` -> `NetworkDetailsPopover` with `Delay 133 ms`, `Packet loss`), right `Layout` switcher (`Gallery`, `Side thumbnail`, `Speaker`, toggles `Hide my view`, `Hide Muted Non-video Participants`) + fullscreen toggle.
  - **Stage**: Responsive 2-tile Gallery (`1fr 1fr`, `#242424`, `10px` radius, `120px` purple silhouette avatar, bottom-left nameplate pill with muted mic SVG), or Speaker/Side thumbnail arrangement.
  - **Bottom Control Bar (`52px`)**:
    - Left cluster: Quick reaction bar (`👍`, `OK`, `+1`), smiley `ReactionsPopover` (with `"Click reactions quickly to trigger a burst effect."`, `Frequently used`, `Default emojis`, and 4 bottom sticker buttons: `Sounds clear`, `No sound`, `Looks good`, `Can't see` + floating burst toast on stage), `Chat` sidebar toggle.
    - Center cluster: `Mic` + `^` device popover, `Camera` + `^` device/effects popover, `Share` screen button, `Participants (2)` + `^` copy-info popover, `#d14642` `Hangup` button.
    - Right cluster: `...` `More` menu (`Effects [Beta]`, `Settings`).
  - **Sidebars (`400px`)**: `Participants (2)` (with `Host` badge and mute/cam states) and `Millind Meet` in-call `Chat` with live message append.
  - **`SettingsModal`**: 3-tab dark modal (`General` checkboxes, `Effects` camera preview + Blur + 8 real downloaded Lark virtual backgrounds, `Call Statistics` telemetry tables).

## 4. Productivity Apps & Search
- **`CalendarView`**: Light-theme (`#ffffff`/`#f5f6f7`) mini-month calendar, `Day | Week | Month` switcher, `Today` button, timezone gutter, multi-day hourly grid with red `#f54a45` live time line and sample Lark event blocks + `+` FAB.
- **`DocsView`**: Light-theme `Lark Docs` with left tree (`Home`, `My Space`, `Shared`, `Starred`, `Trash`), `#1456f0` `New` dropdown, Drive file table, and `TemplatesModal`.
- **`ContactsView`**: Dark-theme directory with org department filter, `Primary administrator` tag, `Add Organization Member` modal/feedback.
- **`TasksView`**: Dark-theme task workspace with `Owned` header, `List | Kanban` switcher, priority/assignee filters, interactive task completion checkboxes.
- **`GlobalSearchModal`**: `1040×901` max-width centered command palette (`Ctrl+K`) with filter pills and live keyword matching across Chats, Contacts, Docs, and Meetings.
