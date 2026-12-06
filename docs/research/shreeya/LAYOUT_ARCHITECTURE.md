# Layout Architecture — `shreeyadesai.com`

## Cream Main + Chartreuse Fixed Reveal Footer
- Main container (`background: #FDFDF5`, `position: relative; z-index: 10`) carries a bottom margin equal to the fixed footer height (`~420px–460px`), so scrolling past `ArcCarousel` reveals the fixed `#EAF3B2` chartreuse footer (`z-index: 0; bottom: 0`) underneath.
- **Hero (`#hero`)**: Centered viewport intro (`min-height: 85vh`) with 3 editorial display rows mixing `85px` Instrument Serif (`#3D568F`) and inline `146×84px` rounded photo frames (`ImageCycler`) plus hand-drawn Tulip (`46×58`) and Smiley (`52×52`) SVGs.
- **Selected Works (`#projects`)**: Staggered 2-column grid (`grid-cols-[1.52fr_1fr]` on desktop for asymmetrical editorial hierarchy: large landscape-tall left column + compact right column offset vertically), `gap: 40px`.
- **Other Works**: 3 equal columns (`grid-cols-1 md:grid-cols-3`, `gap: 24px`).
- **About (`#about-section`)**: Inline `136×156px` rounded `#9FBAF1` portrait badge nestled inline before the `60px` (`28px` mobile) Instrument Serif statement.
- **Case Studies (`CaseStudyView`)**: Dark `#161616` canvas with `min(1160px, 100% - 48px)` centered container, top `AudioStoryPlayer` right-aligned opposite `44px` General Sans title, hero `#C3EAE1` mint rounded banner card, and 2-column reading split (`240px` sticky left TOC + `1fr` max `760px` narrative column).
