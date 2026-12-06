# Component Inventory — ritikgoyal.in

| Component | Role & Behavior |
| :--- | :--- |
| `RitikApp` | Top-level client shell managing `?page=` / `?filter=`, `TldrProvider`, `HoverCursor`, ClickSpark acoustic feedback, ambient audio state, and smooth scroll targets. |
| `HeaderNav` + `ScrambleText` | Desktop single-row header (`Ritik Goyal`, `Work`, `How I Work`, `AI`, `About`, `Resume`) with mono/display character-scramble hover reveal; mobile hamburger trigger + slide-down panel drawer. |
| `HoverCursor` | Fine-pointer spring-physics blue `#0a3bae` dot (`12px`) expanding into pill badges (`VIEW`, `VIEW CASE STUDY`, `DRAG →`, `KNOW MORE`, `SEE HOW`, `REPLAY`, `MUTE`/`UNMUTE`) or translucent hover state (`44px` @ `0.3` opacity). |
| `ClickSparkCanvas` | Window-wide subtle `#0a3bae` radial click burst + soft synthesized acoustic tick via Web Audio API. |
| `TypewriterWords` | Cycles last hero word (`fast`, `right`) with typing (`85ms`), hold (`1600ms`), deleting (`45ms`) intervals and blinking `_` `.tw-caret`. |
| `HeroPortraitStage` / `DitherCanvas` | 4×4 ordered Bayer halftone dither renderer turning `/images/hero-portrait.jpg` into crisp animated `#0a3bae` squares with subtle edge extraction, flicker, shimmer, and 2-second cubic coarse-to-fine intro ramp. |
| `HowIWorkStage` / `HowIWorkStageMobile` | Scroll-driven sticky `<canvas>` morphing `/images/how-i-work-scene.jpg` from full viewport into left rail while fading/translating in the principles column; mobile vertical collapse on scroll. |
| `TldrProvider`, `TldrToggle`, `TldrFloating` | Context state toggling `data-tldr="on"|"off"`; dims (`opacity: 0.28`) and strikes through `[data-skim="dim"]` phrases while keeping core highlights sharp ink. |
| `DragStrip` | Infinite 3x-cloned pointer-draggable horizontal strip with inertia decay (`0.94` per 60fps tick), hover deceleration, and click-vs-drag guard (`>8px` threshold). |
| `GalleryStrips` | 2-row opposite-direction CSS `marquee-drift` strip (`60s linear infinite`) + IntersectionObserver pause + desktop lightbox `<dialog>` with arrow keys & Escape navigation. |
| `PixelSceneBand` | Procedural pixel-art canvas engine rendering parallax buildings, temple, trees, street lamps/benches/bins/hydrants, running dog, flapping birds, clouds, animated cyclist + bob + thought bubbles (`16px RgPixelOperator`). |
| `SoundHint` & `MuteToggle` | Shared subscription store persisting mute state in `localStorage`, bobbing blue floating pill (`click anywhere to hear the birds`), and footer speaker toggle. |
| `ProjectVideo` | Viewport-lazy auto-playing muted looping `<video>` with `.webp` poster and optional corner Replay icon button. |
| `CaseStudyView` | Reusable template for Photon Pulse, Sana, AI tools, and Shifu web case studies with sticky sidebar TOC, `/case-mark.gif` mark, metadata/metrics grids, and Previous/Next navigation. |
