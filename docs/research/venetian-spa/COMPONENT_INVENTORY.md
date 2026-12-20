# Component Inventory — venetianspa.ca

Modular suite inside `src/components/sites/saas-products/venetian-spa/` + route `/venetianspa` (`?page=home|about|services|headspa|location|gift-card|policy`):

1. **`VenetianShell.tsx`**: Sticky transparent-to-frosted-cream navigation bar (switching white -> gold logo & underlined active tab), mobile full-height gradient drawer, fixed right `W. Nominee` Awwwards tab, `BookingModal` / Fresha CTA trigger, and rounded `#B69F64` gold arched Footer.
2. **`HomeSections.tsx`**:
   - Full-bleed Hero video (`hero.mov`) with `A REFINED GLOW, THE VENETIAN WAY` display title + gold-corner arched crown into `#ECE8DF` canvas.
   - `Beauty Is A Way Of Life`: faded Venice canal backdrop, arched storefront photo flanked by diamond crests, philosophy copy, `Discover More` pill button.
   - `A Sensory Experience, Thoughtfully Composed`: interactive horizontal 4-slide Carousel (`NAIL ARTISTRY`, `MANICURE & PEDICURE`, `FACIALS & HEAD SPA`, `BAR`) with prev/next gold buttons.
   - `Every Detail, A Pleasure`: sticky/pinned typography over blurred `V.` monogram watermark with upward-drifting photo cards.
   - `Experience Your Venetian Escape`: 2-column gallery photo + editorial invitation.
   - `Glow With Us (@VENETIANSPA.CA)`: 11-tile horizontal IG reel strip with interactive Prev/Next Lightbox Dialog.
   - `Over 1,000 Five-Star Reviews Across Winnipeg`: sticky display title with 4 staggered floating `#CEC6B3` arched testimonial cards.
   - `Get In Touch With Us`: full-bleed backdrop contact section with white rounded fields (`25px` radius), location selector (`St. Vital Centre`, `CF Polo Park`, `Kildonan Place`), file picker, and confirmation state.
3. **`SubPages.tsx`**: Full interactive sub-views for `AboutView`, `ServicesDrinksView` (w/ 3-slide carousel + 10-question FAQ accordion + Service/Drink PDF drawer links), `HeadspaView`, `LocationView` (3 Winnipeg locations + Groups & Events form), `GiftCardView` (volume bonus tiers `10%–18%`), and `PolicyView`.
