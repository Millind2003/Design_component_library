# Layout Architecture — `gahan.earth`

## Home Stage (`HomeView`)
- Viewport-locked canvas (`height: 100dvh; overflow: hidden`) in `#F2F2F2`.
- Top bar (`padding: 40px 40px 0`, `pointer-events: none` container with `auto` children) houses `GAHAN RAO` logomark (`32px` Clash Grotesk Bold + `24x24` starburst SVG) on the left and a two-column bio (`width: 372px` + `gap: 80px` + `width: 390px`) on the right.
- `.stage` sits behind (`z-index: 1`) across the entire viewport so WebGL edge flares/particles reach screen bounds unclipped, sized dynamically relative to `.carousel-frame` (`top: 144px; bottom: 34px`).
- Floating controls (`bottom: 40px`): `.sound-toggle` pill (`left: 44px`, `45px` tall) and `.effect-switch` (`left: 50%; translateX(-50%)`).
- Tablet (`<= 1024px`) stacks header vertically (`gap: 32px`), recalculating stage top offset dynamically. Mobile (`<= 640px`) stacks bio vertically, shrinks control bar (`scale(0.84)`), and moves `45x45` circular sound button to top-right (`top: 24px; right: 24px`).

## Case Studies & About (`ProjectDetailView` / `AboutView` / `PhotographyView`)
- Central reading column: `width: min(952px, calc(100% - 2 * var(--gutter)))`, `padding: 120px 0 180px` (`80px 0 160px` on About).
- Asymmetric 2-column content rhythm inside `.block--text`: `400px` sticky/left heading (`h2`, `24px`, semibold `600`) + `24px` gap + `528px` body (`16px`, medium `500`, `line-height: 1.6`).
- Fixed 6-layer progressive edge blur strips top (`90px`) and bottom (`114px`) using exponentially doubled blur radii (`0.5px, 1px, 2px, 4px, 8px, 16px`).
- Case study `.page` (`z-index: 1`) carries `margin-bottom: 80dvh` so scrolling past the article uncovers `.up-next` (`position: fixed; bottom: 0; height: 80dvh; z-index: 0`).
