# Tech Stack Analysis — `shreeyadesai.com`

## Original Stack vs. Next.js Port
- **Original Site:** Built in Framer (`framer-sites`) with Lenis wheel smoothing, custom cursor (`data-framer-cursor`), per-character split reveal, inline custom `ImageCycler` (`RBbbZsEcP`), `ArcCarousel` & `EyeTracker` (`PrNabA4d2.DCTAIFFO.mjs`), `Split_Image_Compare.DTdBmypt.mjs`, and Fontshare (`General Sans`) + Google Fonts (`Instrument Serif`, `Manrope`).
- **Next.js Port Architecture:**
  - Pure React 19 + TypeScript strict modules in `src/components/sites/aesthetic-portfolio/shreeya/` with zero external runtime Framer scripts.
  - Self-hosted WOFF2 fonts (`SdInstrumentSerif`, `SdGeneralSans`, `SdManrope`) and all 60+ local images, MP3 audio stories, and MP4 looping product demos stored under `public/sites/shreeya/`.
  - Spring physics loops inside `CustomCursor.tsx`, `ArcCarousel.tsx`, and `GooglyResumeButton.tsx` implemented cleanly inside `useEffect` with proper `cancelAnimationFrame` teardown and `pointer-events-none` overlays.
