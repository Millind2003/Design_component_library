# Page Topology — ritikgoyal.in

## Routes Mapped into `/ritik`

All views support instant navigation via internal tab/view state synced to `?page=` and `?filter=` query parameters inside `/ritik`.

1. **Home (`?page=home`)**
   - Header nav (`Ritik Goyal`, `Work`, `How I Work`, `AI`, `About`, `Resume` external).
   - Hero section with 3-line display headline + typewriter cycling word (`fast` / `right`) + blinking `_` caret + dithered blue Bayer halftone portrait (`HeroPortraitStage` on desktop right edge & mobile top bleed).
   - `Work` section (`WorkPager` slide deck style on desktop / stacked on mobile):
     - `Product design / Photon Pulse / 2025` + draggable 5-card strip (`DragStrip`) linking to Photon Pulse case study.
     - `Product design / Sana / 2026` + draggable 4-card strip (`DragStrip`) linking to Sana case study.
     - `Website design / Shifu Ventures / 2025-26` + `Website design / Shifu Foundation / 2025-26` 2-column grid + `View more →` CTA to `Work` view.
   - `How I Work` (`#how-i-work`): Sticky top-down dithered night desk `<canvas>` (`how-i-work-scene.jpg`) morphing from full-bleed into left rail + right column `TL;DR` toggle + 5 numbered principles (`01.`–`05.`) with strikethrough dim spans & internal cross-links.
   - `How I use AI to be the fastest version of myself`: 2 intro statements + 2 featured AI cards (`The map rig`, `The copy agent`) + `View more →`.
   - `Screens`: 2-row opposite-direction continuous marquee (25 product screenshots) + click-to-open keyboard-navigable lightbox modal.
   - `What I'm looking for`: 3 concise paragraphs in the 2-column editorial grid.
   - Pixel-art parallax `PixelScene` band (`400px` height) with skyline, buildings, temple, trees, street furniture, dog, birds, clouds, animated cyclist + thought bubbles + floating `"click anywhere to hear the birds"` pill + ambient audio (`/audio/birds-morning.mp3`).
   - Minimal 1px top-bordered footer (`DESIGNED + CODED WITH ♥ BY RITIK`, `Email`, `LinkedIn`, `Resume`, mute/unmute icon button).

2. **Work (`?page=work`)**
   - Sticky/top filter bar (`All`, `Product design`, `Website design`, `Others`) with query persistence.
   - 2-column project grid covering all 10 projects (`Photon Pulse`, `Sana`, `Shifu Ventures`, `Shifu Foundation`, `Shaping 3D`, `Novo Cinemas`, `Pitch decks`, `Shifu Den`, `Youngun`, `Shifu office and brand`).

3. **AI (`?page=ai`)**
   - Intro statement (`What AI does for me` / `What it doesn't`).
   - 2-column grid of all 4 AI workflow case studies (`The map rig`, `The copy agent`, `The deck skill`, `The consistency guard`).
   - Space-themed pixel band + `"click anywhere to hear the city"` + ambient track (`/audio/space-travel.mp3`).

4. **About (`?page=about`)**
   - Bengaluru intro, travel note, social contact links (`LinkedIn`, `X`, `email`), and clean footer.

5. **Case Studies (`?page=photon-pulse`, `?page=sana`, plus AI & Website detail views)**
   - Left sticky rail (`← Back to work`, animated `/case-mark.gif` blue cat, scrollable section TOC highlighting active section, `TL;DR` toggle button).
   - Main content column: category/year header, 4-column metadata strip (`Role`, `Team`, `Timeline`, `Company`), 3-column impact metric strip, looping product videos with poster + replay button, structured problem/challenge/solution narrative blocks supporting `TL;DR` strikethrough filtering, and `Previous` / `Next` case study footer nav.
   - Photon Pulse includes the bottom-right / bottom-center dismissible NDA notice note (`"A note before you start..."`).
