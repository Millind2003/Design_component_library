# Tech Stack Analysis — `gahan.earth`

## Original Stack vs. Next.js Port
- **Original Site:** Static HTML/CSS/vanilla JS enhanced with bundled Three.js WebGL custom element (`card-carousel.js`), MetalForge spring web components (`segmented-control.js` / `interactions.js`), Lottie (`lottie_light.min.js`), Web Audio API (`sound.js`), SimplexNoise (`spacedots.js`), and Clash Grotesk + Brockmann web fonts.
- **Next.js Port Architecture:**
  - Direct `three` package integration inside `'use client'` React components (`EffectCarouselCanvas.tsx` and `SpaceDotsView.tsx`) using the exact extracted GLSL shaders (`f0`, `d0`, `p0`, `m0`, `_0`, `x0`), 35-cluster Voronoi geometry, and 32,000 particle buffers — zero external script injection, full React 19 lifecycle cleanup (`renderer.dispose()`, `geometry.dispose()`, cancellation of `requestAnimationFrame`), and TypeScript strict compliance (`no any`).
  - Native React implementation of MetalForge `SegmentedControl` physics (`requestAnimationFrame` sub-stepped spring ODE solver at 1/600s steps matching `ve = { snap: [.38, .25], morph: [.4, .36], pop: [.5, .5] }`) for crisp 60/120fps stretchy pill motion without Shadow DOM boundary quirks.
  - Native Canvas/SVG Lottie renderer & Three.js interactive `SpaceDots` synthesizer fallback so audio reactivity works even without microphone permission or offline.
  - Fonts (`Clash Grotesk Variable`, `Brockmann` 400–700) and all 87 media/sound files served locally from `/sites/gahan/...`.
