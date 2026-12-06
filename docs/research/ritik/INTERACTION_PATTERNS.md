# Interaction Patterns — ritikgoyal.in

1. **Spring Custom Cursor (`HoverCursor`)**
   - Tracks pointer on `(pointer: fine)` media query devices (`opacity: 0 -> 1` on move).
   - Spring solver: `k = 400`, damping `c = 45` integrated over bounded frame delta (`<= 32ms`).
   - Reads `[data-cursor-label]` on hovered ancestors to morph dot width (`12px` -> measured label width) and height (`12px` -> `34px`) with optional contextual icon (`EyeIcon` for `View*`, `LongArrowRight` for `Drag`, `BulbIcon` for `See how`).

2. **Ordered Bayer Halftone Canvas**
   - Uses 4×4 threshold matrix `[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]` normalized by `(v + 0.5) / 16`.
   - Computes spatial luminance + edge gradient (`(|L[n]-L[n+1]| + |L[n]-L[n+w]|) * 2.2`) to emphasize contours in `#0a3bae` squares batched by alpha (`DitherBatch`).

3. **Scramble Text Nav Hover**
   - On pointer enter, renders temporary glyphs across non-space characters over ~`280ms`, resolving sequentially from left to right.

4. **Typewriter Last-Word Loop**
   - Alternates `["fast", "right"]` with `1600ms` hold, `45ms` backspace, `380ms` pause, `85ms` type speed, plus CSS `step-end` blinking `_` caret.

5. **Interactive `TL;DR` Skim Mode**
   - Toggle button flips `data-tldr="on"|"off"` on root container; non-essential spans (`data-skim="dim"`) fade to `0.28` opacity with `1px` strikethrough while bold key takeaways (`#1c1b17`) pop cleanly for 10-second scanning.

6. **Pointer-Draggable Inertia Carousels (`DragStrip`)**
   - Clones tile sequence 3× for seamless modulo wrap; gentle `30px/s` ambient drift pauses smoothly on pointer enter (`0.22s` ramp), responds immediately to pointer capture drag + momentum throw.

7. **Ambient Sound + Pixel Street**
   - First user interaction anywhere unlocks `/audio/birds-morning.mp3` (Home) or `/audio/space-travel.mp3` (AI) with smooth `rAF` volume ramp (`0 -> 0.5`) whenever the footer pixel scene is in viewport and unmuted.
