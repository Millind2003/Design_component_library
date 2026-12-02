# Tech Stack Analysis — Lark Web & VC Client

## Target Observed Architecture
- **Frontend Bundle:** React web application served from `sf16-scmcdn.larksuitecdn.com` (`ee/web-client-next-oversea` for Messenger/Docs/Calendar/Tasks + `byteview/vc-web` & `byteview/vc` for Video Conferencing).
- **Design System:** ByteDance / Lark **Universe Design** (`ud-*` tokens, `LarkEmojiFont`, `RobotoMedium`, semantic `--bg-*` / `--N00..N1000` / `--B50..B900` dark and light variable sheets + `--vctoken-*` VC overlay sheet).
- **Local Desktop Inspection:** Installed Windows Electron/Chromium build at `C:\Users\DELL\AppData\Local\Lark\app\webcontent\messenger-vc\css\` uses identical CSS custom properties (`--N00`–`--N1000`, `--B50`–`--B900`, `--bg-*`), confirming 1:1 token parity between Lark Desktop and Lark Web.

## Clone Implementation Choices & Explicit Approximations
- **Framework:** Next.js 16 App Router (`src/app/lark/page.tsx` Server Component reading `searchParams`), React 19, TypeScript strict (`no any`), Tailwind CSS v4 + namespaced `.lk-root` and `--lk-*` custom properties in `src/app/globals.css`.
- **Simulated / Approximated Elements:**
  1. **Workspace `Email` item:** Displays Lark Mail's workspace-disabled indicator tooltip/notice rather than a live mailbox, matching the inspected tenant state.
  2. **Top-left `+` Quick Create menu & Avatar popup:** Implemented cleanly following Universe Design popover patterns (modeled after inspected sub-menus).
  3. **CDN Timeout Fallback:** `cdn-tos-cn.bytedance.net` timed out during asset extraction and is replaced with clean inline SVGs (`lucide-react` / custom Lark `icons.tsx`).
  4. **Effects Camera Preview:** Replaced live webcam capture with a clean animated studio-backdrop avatar preview so clicking virtual backgrounds (`Blur`, `Coffee Time`, `Office Dusk`, `3D Blue`, etc.) works deterministically without exposing any real webcam photo.
