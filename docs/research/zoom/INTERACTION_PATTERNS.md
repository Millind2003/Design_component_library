# Interaction Patterns — Zoom Workplace Web

1. **`New meeting` Split Flow**:
   - Clicking `New meeting` triggers `PreJoinPromptModal` (`"Join in Zoom Workplace app?"`) unless `Settings -> General -> Always join from browser` is enabled — in which case it launches directly into `MeetingRoomView`.
   - Clicking the small `v` chevron opens the dropdown (`Use my Personal Meeting ID`, nested `619 139 3431` copy/PMI Settings submenu).
2. **`Join` Modal**: Typing any Meeting ID enables the `#0e71eb` `Join` button and enters the room; dropdown picks from recent history (`619 139 3431`, `836 155 38908`).
3. **`Schedule` Flow**: Transitions to `CalendarView` with the inline Event Composer pre-opened so edits update the visible week schedule on `Save`.
4. **Monetization CTA Funnel (`Upgrade` -> `Buy now` / `Redeem offer` -> `Your cart`)**:
   - Interactive user license stepper (`1+` users), live subscription cycle switching (`Annual prepaid` / `Annual billed monthly` / `Monthly`), promo code (`PRICING_PROMOTION` 30% discount), and dynamic total recalculation.
5. **In-Meeting Room Controls**:
   - `Unmute`, `Video`, `Share`, `Raise Hand`, `React` emoji bursts + status indicators (`Yes`, `No`, `Slow down`, `Speed up`, `I'm away`, `Be right back`), `Show Captions` live bottom subtitle strip, `Participants`, `Chat` composer, `Host tools` live switches, `Zoom AI` assistant panel, and `End -> End Meeting for All / Leave Meeting`.
6. **`Global Search (Ctrl+K)` & Workspace Navigation**: `Ctrl+K` or header search pill opens `SearchModal`; clicking results navigates straight to the target app (`Meetings`, `Canvas`, `Whiteboard`, `Contacts`).
