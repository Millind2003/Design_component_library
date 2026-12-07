# Interaction Patterns — `shreeyadesai.com`

1. **Spring Dot Cursor (`CustomCursor.tsx`)**: Follows `pointermove` across desktop viewports (`pointer: fine`) using `requestAnimationFrame` spring smoothing.
2. **Hero Character Reveal + Media Rise (`HomeView.tsx`, `ImageCycler.tsx`)**: Editorial characters stagger in (`opacity` + `translateY(10px -> 0)`) while inline `ImageCycler` slots rise smoothly (`translateY(80px -> 0)`) and cycle across 3 frames every `2000ms`.
3. **Project Card Hover Arrow Badge**: Hovering any card smoothly scales the thumbnail slightly (`1.02`) and reveals the top-right frosted circular `↗` arrow pill (`0WdlbYq1VvFACXTHGyhX8VJXWGk.png`).
4. **Curved Radial Photo Arc (`ArcCarousel.tsx`)**: 19 photos orbit around a `1200px` bottom pivot (`transformOrigin: center 1200px`, `perspective(1000px)`), responding to pointer drag/fling inertia (`grab`/`grabbing`), wheel tilt, and `ArrowLeft`/`ArrowRight` navigation.
5. **Cursor-Tracking Googly-Eye Resume Pill (`GooglyResumeButton.tsx`)**: Pupils calculate vector angle & radius toward mouse coordinates via spring interpolation and trigger `scaleY: 0.25` blink every `3000ms`.
6. **Story Audio Waveform & Before/After Split (`AudioStoryPlayer.tsx`, `SplitImageCompare.tsx`)**: Real MP3 narration playback animates waveform bar colors left-to-right; clip-path comparator supports smooth pointer drag & hover scrubbing.
