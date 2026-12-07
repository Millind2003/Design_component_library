# Interaction Patterns — `gahan.earth`

1. **5 Real-Time WebGL Carousel Modes (`EffectCarouselCanvas.tsx`):**
   - `Stretch`: Full-frame X-stretch compression toward screen edges (`(1 - exp(-k*t))/k`), vertical flare magnification, 4-sample smear, chromatic aberration, saturation lift, and vivid HSV hue-shifted edge rims.
   - `Bulge`: Convex fisheye magnification (`lensZoom = 0.5`, `lensPow = 1.6`) across 5 visible cards with soft edge falloff into `#F2F2F2`.
   - `Drum`: True 3D cylindrical projection (`R = 1.35`, vertex bend `1/R`, surface normal rotation, and `pow(vFacing, 0.8)` shading).
   - `Shatter`: 35 irregular Voronoi polygon clusters (`24x28` jittered mesh) rotating around random 3D axes and scattering outward by card offset.
   - `Dust` (`thanos`): Smooth procedural FBM noise wipe removing pixels along a ragged ash-burned front (`TH_ASH`) while spawning `32,000` swirling WebGL point particles (`gl_PointSize` perspective scaled).
2. **Stretchy Elastic Segmented Pill (`SegmentedControl.tsx`):**
   - When switching left or right, the leading edge (`R` or `L`) jumps ahead immediately with a crisp `snap` spring (`period 0.38s, bounce 0.25`) while the trailing edge follows `55ms` later with a `morph` spring (`period 0.40s, bounce 0.36`), causing the black pill indicator to physically elongate during motion and snap back cleanly.
3. **Letter-Roll Hover (`LetterRollLink.tsx`):**
   - Characters duplicate vertically (`roll-a` + `roll-b`), rolling upward (`translateY(-100%)`) on hover/focus with `20ms * index` stagger and overshoot spring (`cubic-bezier(0.34, 1.56, 0.64, 1)`).
4. **3-Card Tilted Stack -> 360° 3D Flip Viewer (`AboutView.tsx`):**
   - Cards rest at `-7.5deg / 7.5deg / -7.5deg`; hovering any straightens the entire fan simultaneously; clicking triggers WAAPI `rotateY(0deg -> 360deg)` with `scale(1.15)` over a `blur(24px)` overlay revealing the Gahan starburst logo on the `180deg` back face.
5. **Web Audio UI Sound System (`sound.ts`):**
   - All sound effects decode into `AudioBuffer` once, route through `GainNode` + `DynamicsCompressorNode`, support overlap polyphony limits, and compute swipe rate/gain dynamically from real-time carousel velocity.
6. **Scroll Progress Ring, Parallax Footer & PIN Code Gate (`ProjectDetailView.tsx`):**
   - `to-top` SVG stroke completes smoothly with scroll depth and rides upward along the revealing `Up next` edge while `footerText` translates `-64px -> 0px`.
   - `Circles` renders the white elevation card (`440px`) with the interactive 6-digit PIN morph input (`123456` or bypass preview button).
