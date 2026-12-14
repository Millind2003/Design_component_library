# Tech Stack Analysis — wisprflow.ai

## Observed Original Stack
- Webflow Enterprise + custom GSAP 3.15 (`ScrollTrigger`, `MotionPathPlugin`, `SplitText`, `DrawSVGPlugin`), Lottie JSON icons, SVG `<textPath>` animations, and modular Webflow CDN styling (`flowsite-dev.webflow.shared.*.css`).

## Local Clone Architecture
- **Pure React 19 + Tailwind CSS v4 + Self-Hosted Fonts/Assets:** Reproduces every visual surface, typographic pair (`EB Garamond` + `Figtree` + `JetBrains Mono`), dynamic scroll corner rounding (`useEffect` + `rAF`), CSS/SVG curved `<textPath>` marquee animations, character wave button hover, interactive Feature Sandbox, 3D curved Testimonials carousel, split FAQ reader, and full sub-pages (`Notetaker`, `Business`, `Pricing`, `Lab`) with zero third-party Webflow runtime or analytics trackers.
- **Namespace Scoping (`wf-`):** All custom tokens (`--wf-*`), fonts (`WfGaramond`, `WfFigtree`, `WfJetBrainsMono`), and keyframe animations (`wf-*`) live cleanly in `globals.css` with zero collision against existing suites.
- **Folder Placement:** `src/components/sites/saas-products/wispr-flow/` + `src/app/wisprflow/page.tsx` + `public/sites/wispr-flow/`.
