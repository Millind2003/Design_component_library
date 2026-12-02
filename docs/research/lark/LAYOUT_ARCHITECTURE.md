# Layout Architecture — Lark Suite

## 1. Superapp Framed Shell
```
+-------------------------------------------------------------------+
| NotificationBanner (40px, #194294, dismissible)                    |
+------+------------------------------------------------------------+
| Rail | Main App Frame (padding: 6px 6px 6px 0 on #465069)          |
| 60px | +--------------------------------------------------------+ |
| #46  | | Rounded inner workspace (radius: 10px, overflow:clip)  | |
| 5069 | | [Optional Filter] | [Sub-list / Tree] | [Primary Area] | |
|      | +--------------------------------------------------------+ |
+------+------------------------------------------------------------+
```
- When `MeetingRoomView` (`room` / `room-*`) or `PreJoinCard` (`prejoin`) is active via VC route mode, it takes over full viewport (`100vh`) matching `vc-jp.larksuite.com`'s standalone meeting window, while still keeping a discrete top/hover navigation or back-to-Lark-suite return control on exit (`Hangup` -> `meetings`).

## 2. Live VC Room Layout (`100vh` Flex Column)
1. **Top Bar (`h-10`, `#1a1a1a`)**: Left info cluster (`Meeting Details`, `mm:ss` timer, signal bars); Right layout cluster (`Layout` dropdown, fullscreen toggle).
2. **Middle Flex Row (`flex-1 min-h-0 flex gap-2 p-2 bg-[#0a0a0a]`)**:
   - **Stage (`flex-1`)**:
     - `Gallery`: CSS Grid (`grid-cols-2` for 2 tiles, adaptive for more, each `#242424`, `rounded-[10px]`)
     - `Side thumbnail`: Main primary stage + `200px` right thumbnail strip
     - `Speaker`: Full stage focus on active speaker + small PiP overlay
   - **Right Drawer (`w-[400px]` when `Participants` or `Chat` open)**: `#1f1f1f` surface with `1px solid rgba(255,255,255,0.08)` border, `Popout/Close` header icons.
3. **Bottom Control Bar (`h-[52px]`, `#141414`/`#1a1a1a`)**:
   - `grid-cols-3` or `flex justify-between items-center px-4` ensuring center cluster (`Mic`, `Camera`, `Share`, `Participants`, `Hangup`) stays horizontally centered regardless of left/right button count.
