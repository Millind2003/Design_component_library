# Tech Stack Analysis — Zoom Web Workplace & CTA Flows

## Observed Target Architecture
- **Frontend Stack:** Zoom Web Workplace PWA (`7.2.10.3297`) with Prism Design System CSS variables (`--zoom-color-*`), micro-frontend iframes/sub-origins for Scheduler (`scheduler.zoom.us`), Hub (`hub.zoom.us`), Canvas (`docs.zoom.us`), Whiteboard (`app.zoom.us/wb`), Tasks (`us05tasks.zoom.us`), Search (`searchapp.zoom.us`), Calendar (`zcal.zoom.us`), My Notes (`us04mynotes.zoom.us`), AI Companion (`ai.zoom.us`), and Web Client Room (`7.2.10.13179`).

## Clone Implementation Choices & Explicit Approximations
- **Framework:** Unified Next.js 16 App Router workspace (`src/app/lark` sibling `/zoom`), React 19, TypeScript strict (`no any`), Tailwind CSS v4 + namespaced `.zm-root` and `--zm-*` Prism tokens in `src/app/globals.css`.
- **Simulated / Approximated Elements:**
  1. **User Profile Avatar:** Replaced personal account photo with a clean stylized initials avatar (`MS`) matching our clean privacy convention across the suite.
  2. **Camera & Audio Streams:** Replaced live WebRTC hardware streams with interactive state toggles (`Unmute`, `Video` simulated studio card, `Audio`/`Video` device dropdowns, and `Background` selector inside 6-tab room Settings).
  3. **Admin Center & Payment Processing:** `Admin Center` shows an interactive overview drawer/toast rather than mutating external Zoom tenant billing, and `Continue to checkout` confirms the simulated Cyber Week Pro upgrade locally.
