# Design Tokens — venetianspa.ca

## Palette (`vs-` prefix in `globals.css`)
- `--vs-gold: #B69F64` (Venetian Gold — display headings, footer rounded canvas `#B69F64`, borders, sticky nav text & links)
- `--vs-cream: #ECE8DF` (Warm Cream — primary editorial canvas, arched intro card fill, footer horizontal divider)
- `--vs-sand: #CEC6B3` (Muted Taupe/Sand — floating arched testimonial cards `#CEC6B3`)
- `--vs-white: #FFFFFF` (Hero display H1, card overlays, form inputs, submit button border/text)
- `--vs-gold-light: #D3BC88` (Mobile off-canvas menu gradient end)

## Typography
- `--font-vs-display`: `VsBeautique` (`Beautique Display` `/sites/venetian-spa/fonts/BeautiqueDisplay-Regular.woff2`), weight `400`, hero H1 `90px` (`line-height: 1.09em`, `letter-spacing: -0.004em`), section H2 `65px` / `90px`, carousel card H2 `55px`, sub-H3 `25px`, nav & CTAs `16px`.
- `--font-vs-body`: `VsInter` (`Inter-V` `/sites/venetian-spa/fonts/Inter-V.woff2`), `15px` form inputs (`letter-spacing: -0.0156em`), `16px` editorial body copy, `12px` copyright.

## Signatures
- Giant arched intro crown (`border-radius: 450px 450px 0 0` cut into `#B69F64` top corners below hero video)
- Arched storefront photo & 4 arched testimonial cards (`border-radius: 450px 450px 0 0`)
- Sticky navigation bar (`height: 125px`, `margin-bottom: -125px`) inverting seamlessly from white over video -> gold (`#B69F64`) over frosted cream on scroll
- Pinned viewport typography (`EVERY DETAIL, A PLEASURE.` and `OVER 1,000 FIVE-STAR REVIEWS ACROSS WINNIPEG`) with parallax floating portrait / testimonial cards
- Pill buttons (`border-radius: 30px`, `1px solid`, `0.7s` fill transition) and rounded gold footer (`border-radius: 140px 140px 0 0`, `-mt-[140px] md:-mt-[200px]` overlap above contact banner)
