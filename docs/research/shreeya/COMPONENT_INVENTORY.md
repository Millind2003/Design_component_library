# Component Inventory — `shreeyadesai.com`

Placed under `src/components/sites/aesthetic-portfolio/shreeya/`:

1. `types.ts` — Strong interfaces for `ShreeyaProjectSlug`, `ProjectSummary`, `CaseStudyData`, `HeroCyclerSlot`, and `ArcPhotoItem`.
2. `data.ts` — All real assets (`/sites/shreeya/...`), copy, 3x3 Hero ImageCycler groups, 7 projects (`wibey`, `policyvisualizer`, `defenderx`, `credentialmanagement`, `traces`, `tokenmind`, `sharedsecrets`), About bio, 19 Arc Carousel images, and complete dark case-study entries for `wibey`, `tokenmind`, and remaining showcases.
3. `icons.tsx` — Exact hand-drawn SVGs (`YellowTulipSvg`, `LimeSmileySvg`, `NavHomeIcon`, `NavWorkIcon`, `NavAboutIcon`).
4. `CustomCursor.tsx` — Spring-lagged solid black circular dot (`#0A0A0A`, desktop hover devices only).
5. `FloatingPillNav.tsx` — Translucent blurred grey top pill nav (`Home`, `Work`, `About`) tracking active viewport section and auto-collapsing/revealing with scroll direction.
6. `ImageCycler.tsx` — Inline rounded `4px` photo cycler rotating across 3 curated frames every `2000ms` + vertical entrance rise.
7. `ArcCarousel.tsx` — Interactive 19-card radial arc carousel (`radius: 1200px`, `perspective: 1000px`) with drag/momentum inertia (`grab`/`grabbing`), keyboard Left/Right navigation, and smooth auto-drift/snap.
8. `GooglyResumeButton.tsx` — `#1A1A1A` 52px rounded CTA button featuring 2 live cursor-tracking googly eyes (`stiffness: 150, damping: 20`) with `3000ms` periodic blink animation.
9. `SplitImageCompare.tsx` — Interactive before/after clip-path image comparator with vertical divider hairline and 3-dot grab pill.
10. `AudioStoryPlayer.tsx` — `"Don't wanna read? Listen my story!!"` real `<audio>` player with Play/Pause toggle and interactive 38-bar cyan/teal progress waveform.
11. `HomeView.tsx` — Cream main panel sitting over the fixed `#EAF3B2` footer reveal, including Hero character entrance, staggered `Selected Works` with top-right hover `↗` arrow badge, `Other Works`, `About` inline portrait block, `ArcCarousel`, and fixed Footer.
12. `CaseStudyView.tsx` — Dark `#161616` editorial case study layout (`Back to home`, `AudioStoryPlayer`, Sticky Left TOC, numbered `01–04` sections, `SplitImageCompare` widgets, looping demo videos, Impact grid/table).
13. `ShreeyaApp.tsx` — Root view coordinator switching cleanly between `/` and `?project=<slug>`.
