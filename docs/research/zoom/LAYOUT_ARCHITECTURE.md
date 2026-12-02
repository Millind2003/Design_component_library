# Layout Architecture — Zoom Workplace Web

## 1. Main Workplace Shell (`100vh`)
```
+----------------------------------------------------------------------+
| ZoomHeader (64px, #ffffff, border-b #dfe3e8)                         |
|  [Logo Workplace] [Discover] [Pricing]   [< > Search Ctrl+K] [Upgrd] |
+--------+-------------------------------------------------------------+
| Rail   | Workspace Canvas (flex-1, min-h-0, overflow-hidden)         |
| 76px   | - Home: centered max-w-[620px] hero + shortcuts + calendar  |
| #fff   | - Chat/Calendar/Contacts: 260px left panel + main area      |
|        | - Sub-apps (Hub/Canvas/Notes/Tasks): app-specific sidebar   |
| [Sett] |   + optional Workplace Pro bottom promo bar                 |
+--------+-------------------------------------------------------------+
```

## 2. Live Meeting Room Layout (`100vh`, `#131314`)
1. **Top Overlay Bar (`44px`)**: Left `Meeting info (i) Millind Sinha's Zoom Meeting`; Right Green Encryption Shield, `My Notes`, `Zoom AI` star gradient trigger, `View` switcher, `zm` Client Switch pill.
2. **Center Canvas (`flex-1 min-h-0 flex`)**:
   - Stage (`flex-1`): Centered avatar card or simulated camera preview with bottom-left nameplate (`Millind Sinha` + mute red mic).
   - Right Split Drawer (`w-[340px]`–`w-[360px]`): Stackable top/bottom sections for `Participants (1)`, `Chat`, `Host tools`, or `Zoom AI`.
3. **Bottom Control Bar (`64px`, `#131314`)**: `Unmute^`, `Video^` | `Participants^`, `Chat^`, `React`, `Share^`, `Host tools`, `Show Captions`, `More` | `End` red accent.
