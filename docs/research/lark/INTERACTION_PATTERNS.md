# Interaction Patterns — Lark Suite

1. **Global Search (`Ctrl+K` / `Cmd+K`)**: Keyboard shortcut and left-rail magnifying glass open `GlobalSearchModal`; clicking `Escape` or backdrop closes it. Live input filters Chats, Docs, Contacts, and Meetings across scope pills.
2. **Messenger Composer & AI Agent Prompt Chips**: Clicking a suggested prompt chip inside `Lark Solution Consultant - AI Agent` populates or immediately appends a user bubble + simulated contextual AI response (`setTimeout` cleanup safe). Filter sidebar toggles collapse/expand cleanly.
3. **VC Meeting Room Live Controls**:
   - Clicking `👍`, `OK`, `+1`, or any reaction sticker/emoji inside `ReactionsPopover` launches an animated floating reaction burst overlay onto the meeting stage (suppressed if `Settings -> General -> Hide reactions` is checked).
   - Clicking `Mic` / `Camera` toggles live muted/camera state badges on the local `"Millind Sinha (Me)"` tile and participant row; clicking `^` opens audio/video device selection popovers (`Echo Show Microphone`, `Integrated Webcam`, quick `Effects` jump).
   - Clicking `Layout` switches live stage rendering (`Gallery`, `Side thumbnail`, `Speaker`) and applies `Hide my view` / `Hide Muted Non-video Participants` filters dynamically.
   - Clicking `Hangup` (`#d14642`) cleanly transitions back to `MeetingsLandingView`.
   - Clicking `Effects` virtual background thumbnails inside `SettingsModal` updates the live simulated camera preview background immediately (`None`, `Blur`, `Coffee Time`, `Office Dusk`, `Warm Wall`, `3D Blue`, `Office`, `Mountains`, `Sunset`).
4. **Calendar View Switching**: `Day`, `Week`, and `Month` segmented controls switch schedule density; mini-month date selection updates active date highlight.
5. **Docs & Templates**: `New` dropdown creates a temporary row in `My Space`; `Templates` modal lets users preview & `"Use Template"` into a toast confirmation.
6. **URL Deep Linking (`?screen=...`)**: Server `page.tsx` reads `?screen=` for direct deep-linking to any of the 18 documented views.
