# Component Inventory — wisprflow.ai

| Component | Behavior & Responsibility |
| :--- | :--- |
| `WisprShell` | Top announcement bar + fixed centered floating pill header (`Flow` mark, `Dictation | Notetaker` segmented switch, `Business`, `Pricing`, `Lab`, lilac OS-aware CTA with char-wave hover, mobile menu drawer + sticky bottom mobile bar). |
| `WavyButton` | `2px solid #1a1a1a` rounded-lg (`8px`) button splitting label characters so each letter ripples vertically & tilts slightly on hover (matching Webflow's SplitText animation). |
| `ScrollCornerSection` | Observes viewport bounds (`IntersectionObserver` + `rAF` / `scroll`) to smoothly morph section `border-radius` between `0px` (off-edge/full-bleed) and `80px` (`40px` mobile) (`data-corners`). |
| `HeroSpeechRibbon` | Renders the iconic curved left input path (muted raw hesitant dictation with curved inline pills) + centered `#1a1a1a`/`#ffffeb` Flow waveform dock + right solid `#1a1a1a` ribbon with crisp punctuated text flowing out smoothly via SVG `<textPath>` animation. |
| `LogoWall` | `#1a1a1a` rounded band featuring `USED BY PROFESSIONALS AT` and clean monochrome partner SVGs (Amazon, Notion, Klarna, Groupon, Vercel, Mercury, Turing, Microsoft). |
| `SpeedComparisonBand` | `#034f46` band pitting `Keyboard — 45 wpm` (outlined card) vs. `Flow — 220 wpm` (action runner card with curved transcript) with interactive toggle/expansion state to inspect the speed jump. |
| `HowItWorksStage` | 3-step showcase (`Speak naturally`, `Edits as you speak`, `Use it anywhere`) with clickable left vertical bar indicators (`#ff6c4c` active), center card showing raw color-coded filler/correction highlights -> `"Cleaning up... ✨"` pill -> final formatted message/Claude composer, and right editorial summary. |
| `FeatureShowcase` | Sticky left `#e4e4d0` card dynamically matching the selected/scrolled feature: `100+ Languages` (`Deutsch`/`Español` pill switcher), `Vocabulary` (`Sarah`, `Aditya`, `Dillon` + `Add a new word` dialog), `Snippets` (`"my Linkedin"` -> URL expansion), `Tone` (`Formal`/`Casual`/`Very casual` selector updating live message phrasing). |
| `SecurityAndCantoBand` | `#e4e4d0` rounded card with `Your voice stays yours.` & 3 compliance seals (`HIPAA`, `SOC 2 Type II`, `ISO 27001`), followed by the `Powered by Canto-2` 2-col benchmark section. |
| `TestimonialsDeck` | `#1a1a1a` section featuring an interactive / scroll-scrubbed 3D curved perspective card track (`Steven Bartlett`, `Slash Gear`, `Alex Lieberman`, `Elena Verna`, `Fast Company`, `Clay`, `Dave Gilboa`) with Prev/Next controls and smooth cylindrical `rotateX` / `scale` / `zIndex` transforms. |
| `SplitFaqSection` | Left `#034f46` scrollable questions list (12 items) paired with `#e4e4d0` answer bubble card updating immediately on selection. |
| `FinalCtaAndFooter` | Motion-blurred runner background CTA (`You have a way with words. Now, two.`) + `PRODUCTS` 2-card row (`Wispr Flow Dictation`, `Wispr Flow Notetaker` with `New` badge) + 4-col sitemap + oversized `Flow` wordmark. |
| `PricingView` / `NotetakerView` / `BusinessView` / `LabView` | Dedicated sub-views preserving 100% of the visual system across Billing toggles + Comparison Table, Notetaker interactive tabs, Business ROI, and Lab Research filter cards. |
