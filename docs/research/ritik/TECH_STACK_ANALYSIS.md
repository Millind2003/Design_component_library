# Tech Stack Analysis — ritikgoyal.in

## Observed Architecture
- **Original Framework:** Next.js App Router (Turbopack), React 19, Tailwind CSS v4, custom `canvas` 2D renderers, Web Audio API + HTMLAudioElement.
- **No Heavy WebGL Required:** Every signature visual effect (ordered Bayer halftone dithering, scroll-driven sticky desk transformation, 60fps sprite-sheet pixel art skyline, click spark bursts, spring cursor) is achieved with pure 2D Canvas API, `IntersectionObserver`, `ResizeObserver`, and CSS transitions.

## Local Port Strategy
- **Self-Contained Routing:** Mounted at `/ritik` via `?page=home|work|ai|about|photon-pulse|sana|shifu-ventures-site|shifu-foundation-site|map-rig|copy-agent|...` inside a clean client shell so zero root Next.js layouts or routes are polluted.
- **Token Scoping (`rg-`):** All custom fonts (`RgTiempos`, `RgDisplayPatch`, `RgFigtree`, `RgMonoLabel`, `RgPixelOperator`), colors (`--rg-*`), keyframe animations (`rg-tw-blink`, `rg-marquee-drift`, `rg-sound-hint-bob`), and skim selectors (`[data-rg-tldr="on"] [data-rg-skim="dim"]`) are cleanly prefixed/scoped so zero leakage affects Rachel Chen, Gahan, Shreeya, or SaaS suites.
- **Type-Safe React 19 Compliance:** Strict TypeScript (`no any`), refs never accessed during render, external stores (`useSyncExternalStore`) for audio state without synchronous effect `setState`.
