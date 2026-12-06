# Interaction Patterns — Rachel Chen Portfolio

1. **Custom Cursor Pill:** Tracking pointer inside `.rc-root` desktop viewport hides native cursor and moves a GPU-accelerated floating marker: bare `#e65f2e` `8px × 8px` square by default, or expanding into `[■ View project]`, `[■ View website]`, `[■ Copy email]`, or `[■ Coming soon]` on interactive elements (`data-cursor`).
2. **Email Copy Action:** Clicking `Email` in Footer (or clicking RacheLLM's `"Can I email you?"` chip) copies Rachel's contact address cleanly with `"Copied email!"` feedback.
3. **Fun Category Filtering:** Animated filter switch (`All`, `Hackathon`, `Code`, `Design Concept`) filters masonry cards instantaneously.
4. **Live Guestbook Composer (`/notes`):** Clicking `+ New note` transforms the first dashed slot into a live textarea + author field; submitting picks a pastel sticky rotation and prepends the visitor note to the wall.
5. **Case Study Interactions (`/projects/{openai,notion,figma}`):** Left sticky outline scrolls smoothly to section headings (`Overview`, `Solution`, `Reflection`), video figures toggle `Pause/Play` & `Replay`, and Notion's 4-button carousel switches screenshots cleanly.
6. **RacheLLM Chat Drawer:** Slide-in right chat panel with starter prompt buttons and freeform `Ask about Rachel...` composer.
