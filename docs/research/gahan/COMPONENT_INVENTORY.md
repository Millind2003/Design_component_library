# Component Inventory — `gahan.earth`

Placed under `src/components/sites/aesthetic-portfolio/gahan/`:

1. `types.ts` — Strongly typed definitions for `GahanPageId`, `CarouselEffectId` (`stretch` | `bulge` | `drum` | `shatter` | `thanos`), `ProjectCard`, `ProjectDetail`, `GestureItem`, `AboutPhoto`.
2. `data.ts` — All 10 carousel card entries, real case-study copy & asset URLs (`/sites/gahan/...`) for `arkade`, `audioviz`, `polls`, `circles`, 22 `photography` images, and `about` metadata.
3. `icons.tsx` — Exact UI SVGs (`LogomarkIcon`, `BackArrowIcon`, `TopArrowIcon`, `SpeakerIcon`, `LockIcon`).
4. `sound.ts` — Web Audio API engine (`GainNode(1.5)` + `DynamicsCompressorNode`, per-slot voice limiting & min gap, time-reversed buffer playback for `photo-close`, `sessionStorage` mute state, `<audio>` fallback).
5. `LetterRollLink.tsx` — Doubled character ribbon hover effect (`400ms cubic-bezier(0.34, 1.56, 0.64, 1)`, `20ms * i` stagger), supporting `Email` click-to-copy (`Copied`).
6. `SegmentedControl.tsx` — Stretchy pill tab switcher (`Stretch`, `Bulge`, `Drum`, `Shatter`, `Dust`) powered by damped harmonic spring kinematics (`L`/`R` leading-before-trailing asymmetric stretch delay `55ms`).
7. `EffectCarouselCanvas.tsx` — Full-viewport Three.js Dual-Pass WebGL carousel:
   - Pass 1: 35-Voronoi shard geometry (`24x28` jittered quads) + 32,000 particle Thanos ash/dust system (`Points`), custom vertex/fragment GLSL shaders handling `stretch`, `bulge`, `drum` (`1/R` cylindrical curvature + Fresnel lighting), `shatter` (axis-angle tumbling shards), and `thanos` (noise burn edge + curl particle scatter).
   - Pass 2: Fullscreen post-processing fragment shader handling `fxStretch` (exponential X-stretch, vertical flare, 4-tap motion smear, chromatic RGB split, dual-ring hue-shifted vivid rim glow), `fxBulge` (radial lens magnification & edge fade), and dithering.
   - Physics: exponential camera snap stiffness (`9` idle, `30` intro fly-in), pointer velocity fling, wheel scroll snap, hit zones (`card` pointer, `drag` band grab, `default` outside), and carousel swipe/snap Web Audio triggers.
8. `HomeView.tsx` — Floating header, staggered `blur-in` reveal (`0.10s`, `0.25s`, `0.38s`, `0.50s`), `EffectCarouselCanvas`, `SegmentedControl`, `SoundToggleButton`.
9. `AboutView.tsx` — Tilted `-7.5deg / 7.5deg / -7.5deg` portrait cards (`hover` straightens all), click 3D `perspective(1600px) rotateY(360deg) scale(1.15)` WAAPI spring modal with logomark card back and frosted `backdrop-filter: blur(24px)`, plus biography, values `#1–#6`, impact timeline, and colophon.
10. `PhotographyView.tsx` — 22-photo stacked stream with progressive edge blurs, scroll reveal, and dark (`rgba(16,16,18,0.9)`) interactive `1 / 22` lightbox with keyboard Left/Right/Esc.
11. `ProjectDetailView.tsx` — Shared case-study shell featuring 6-layer progressive top/bottom edge blur, scroll-progress circular `to-top` button (`80x80`), IntersectionObserver scroll spring reveals, fixed `80dvh` parallax `Up next` footer (`-64px -> 0`), gesture Lottie canvas cards (for Arkade), interactive `SpaceDots` Three.js overlay/view (for AudioViz), and the `Circles` 6-digit spring PIN gate (`123456` demo unlock or interactive entry).
12. `SpaceDotsView.tsx` — Interactive Three.js audio visualizer (`12,000` Fibonacci sphere vertices modulated by real-time mic/synth FFT + Simplex noise, `2,000` emitting velocity particles, and `4,000` depth-faded starfield).
13. `GahanApp.tsx` — Root client controller managing active subpage (`home` | `about` | `photography` | `arkade` | `audioviz` | `polls` | `circles` | `spacedots`), active shader effect, sound state, and URL/session return-card memory.
