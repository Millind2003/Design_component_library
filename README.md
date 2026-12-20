# Design Component Library

A clean, standalone codebase and showcase containing modern, production-ready frontend components extracted and organized for creating new websites.

---

## ⚡ Quick Start

To preview and interact with all the components:

```bash
# Install dependencies (if not already installed)
npm install

# Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 Component Collections & Previews

### Video Conference & Collaborative Workspaces

| Collection | Preview Route | Key Components |
| :--- | :--- | :--- |
| **Webex (Unified App & Meetings)** | `/webex` (`?screen=meetings\|collapsed\|join\|schedule\|messaging\|calls\|teams\|settings\|search\|ai`) | Momentum Dark Shell (`TopHeader` + `StatusBanner` + Collapsible `Sidebar` Rail), `MeetingsView` (PMR Copy, Expanded/Collapsed Action Strip, Onboarding Cards), `JoinModal`, 2-Col `ScheduleView` (Unified Web Scheduler MFE), Split-Pane `MessagingView` + Rich Composer, `CallsView` Dialer, `TeamsView`, Full-Viewport `SettingsView`, `SearchView`, Docked `AiSidecar` |
| **Google Meet (GM3 Workspace)** | `/meet` (`?screen=meetings\|calls\|new-menu\|joining-info\|calendar\|support\|settings-audio\|settings-video\|settings-history\|settings-general\|settings-records\|mobile-drawer\|room\|room-muted\|room-details\|room-people\|room-chat\|room-tools\|post-call\|notes\|notes-active\|notes-settings\|notes-save`) | Fixed `MeetHeader` (Code/Join Pill, `New` Dropdown, `In-person notes` Pill, Support `?` Menu), Desktop `MeetRail` + `MobileDrawer`, Sticky `AgendaHeader` + `CalendarPopover`, Google One `PromoBanner`, `MeetingsEmptyState`, `JoiningInfoModal`, `CallsView` History Cards + `⋮` Menu, 5-Tab `SettingsModal`, Dark `MeetingRoomView` (Split Mic/Cam Controls, `"Your meeting's ready"` Card, Reactions Bar, `⋮` Call Options, Details/People/Chat/Tools Side Panels, Ask Gemini), `PostCallView`, `InPersonNotesView` (Waveform, Settings, Save Modal) |
| **Lark (Superapp & VC Meeting Room)** | `/lark` (`?screen=messenger\|messenger-chat\|edit-filter\|chat-settings\|meetings\|prejoin\|room\|room-details\|room-participants\|room-chat\|room-settings\|calendar\|docs\|drive\|templates\|contacts\|tasks\|search`) | Universe Design Framed Shell (`NotificationBanner` `#194294` + `LarkRail` `#465069`), `MessengerView` (Collapsible Filter Column, Chats List, `"Your every idea sparkles"`, `Lark Solution Consultant - AI Agent` + Composer, `Edit filter` Modal, Chat `Settings` Drawer), `MeetingsLandingView` + `PreJoin` Card, Dark `MeetingRoomView` (`Meeting Details` + `Network` Popovers, `Layout` Switcher, Reactions & Burst Stickers, Mic/Cam `^` Popovers, `Participants` & `Chat` `400px` Sidebars, 3-Tab `SettingsModal` with Effects Virtual Backgrounds & Call Statistics), Light `CalendarView`, Light `DocsView` + `TemplatesModal`, `ContactsView`, `TasksView`, `Ctrl+K` `GlobalSearchModal` |
| **Zoom Workplace & CTA Suite** | `/zoom` (`?screen=home\|join\|schedule\|pmi-settings\|chat\|calendar\|contacts\|settings\|search\|upgrade\|checkout\|prejoin\|room\|room-participants\|room-chat\|room-host-tools\|room-settings\|hub\|recordings\|summaries\|scheduler\|canvas\|whiteboard\|clips\|tasks\|mynotes`) | Light `ZoomHeader` (Discover Products Mega-Menu, Pricing, History, `Ctrl+K` Search, Upgrade, Activity Drawer, Profile Menu) + `ZoomRail` + Mobile Drawer, `HomeView` (`4:40 PM`, `#ff742e` `New meeting` + PMI Submenu & `PmiSettingsView`, `#0e71eb` `JoinMeetingModal`, `Schedule` Inline Composer, Cyber Week `CheckoutCartModal`, `UpgradePricingModal`, `PreJoinPromptModal`), Dark `MeetingRoomView` (Info/Encryption/AI Bar, `Unmute`/`Video`, `Participants`, `Chat`, `React` Bursts, `Share`, `Host tools`, `Show Captions`, 6-Tab `Settings`), Plus `Hub`/`Recordings`/`Summaries`/`Scheduler`/`Canvas`/`Whiteboard`/`Clips`/`Tasks`/`My Notes` (Split AI Companion) |

### Aesthetic Portfolio

| Collection | Preview Route | Key Components |
| :--- | :--- | :--- |
| **Rachel Chen (Product Designer)** | `/rachelchen` (`?page=work\|fun\|notes\|about\|openai\|notion\|figma`) | 12-Col Fixed `RachelShell` (Paper Grain Overlay, Orange Square Active Indicator, Desktop Custom Action Cursor, Expandable `RacheLLM` AI Chat Drawer), `WorkView` (Libre Baskerville Serif Hero + Asymmetric 2-Col Video/Image Project Grid), `FunView` (Filterable 4-Col Masonry), `NotesView` (Pastel Sticky Guestbook + Inline `+ New note` Composer), `AboutView` (Bio, Timeline, `01`–`06` Photo Grid), `CaseStudyView` (`OpenAI x Hardware`, `Notion`, `Figma` Editorial Templates + Video Controls & Carousel) |
| **Gahan Rao (Portfolio & Interactive Shaders)** | `/gahan` (`?page=home\|about\|photography\|arkade\|audioviz\|polls\|circles\|spacedots&effect=stretch\|bulge\|drum\|shatter\|thanos`) | Dual-Pass Three.js GLSL `EffectCarouselCanvas` (5 Interactive Effects: `Stretch` Chromatic Flare & Hue Rim, `Bulge` Convex Fisheye, `Drum` Cylindrical Curvature + Shading, `Shatter` 35-Voronoi Tumbling Shards, `Dust` 32,000 Curl Particle Burn), Spring ODE `SegmentedControl`, Staggered Blur-In Intro, `LetterRollLink` Hover, Web Audio `GainNode` + Compressor Engine (`sound.ts`), `AboutView` 3D Flip Photo Viewer (`rotateY(360deg)`), `PhotographyView` + Lightbox, `ProjectDetailView` (6-Layer `EdgeBlurBars`, Scroll Progress Ring To-Top, Parallax `"Up next"` Footer, `Circles` 6-Digit Pin Gate, `SpaceDotsView` Three.js Visualizer) |
| **Shreeya Desai (Editorial & Interactive Motion)** | `/shreeya` (`?project=wibey\|tokenmind\|policyvisualizer\|defenderx\|credentialmanagement\|traces\|sharedsecrets`) | Cream `#FDFDF5` Editorial Canvas (`Instrument Serif` + `General Sans`), Spring `CustomCursor` Dot, Auto-Hiding `FloatingPillNav`, Character-by-Character Hero Entrance + 3 `ImageCycler` Photo Slots + Hand-Drawn Tulip/Smiley SVGs, Staggered `Selected Works` with Circular Hover `↗` Badge, 19-Photo Radial `ArcCarousel`, Fixed Chartreuse `#EAF3B2` Reveal Footer with Real-Time Cursor-Tracking `GooglyResumeButton` & Giant `Shreeya` Wordmark, Plus Dark `#161616` `CaseStudyView` (`AudioStoryPlayer` MP3 Waveform, Sticky TOC, Interactive `SplitImageCompare` Slider, Looping Demos) |
| **Ritik Goyal (AI-Native B2B Product Designer)** | `/ritik` (`?page=home\|work\|ai\|about\|photon-pulse\|sana\|map-rig\|copy-agent\|...&filter=all\|product-design\|website-design\|others`) | `#fafcfd` Paper + `#0a3bae` Royal Blue Brand (`Tiempos` + `Figtree` + `Geist Mono Caps` + `PixelOperator`), Ordered 4×4 Bayer Halftone `HeroPortraitStage` & Scroll-Docked `HowIWorkStage` `<canvas>`, Spring Pill `HoverCursor` + `ClickSparkLayer`, `TypewriterWords` Hero, `ScrambleText` Nav, Pointer-Inertia `DragStrip` Work Galleries, Interactive `TL;DR` Strikethrough Skim Mode (`01.`–`05.`), Opposing-Row 25-Screen `GalleryStrips` + Lightbox Modal, Procedural Parallax `PixelSceneBand` Skyline & Space Scenes with Ambient Birds/City Audio, and Full Sticky-TOC `Photon Pulse` & `Sana` Case Studies |

### SaaS Product & Brand References

| Collection | Preview Route | Key Components |
| :--- | :--- | :--- |
| **Companion Energy** | `/` | Hero, Navbar, Platform Showcase, Benefits, Testimonials, Automation, How It Works, Final CTA, Footer |
| **Clay** | `/clay` | Hero, Prompt Bar, Flow Diagrams, Feature Grid, Logo Wall, Closing CTA, Primitives |
| **Clay for Marketing** | `/clay/clay-for-marketing` | Persona Switcher (dropdown), Two-tone Hero, Hover-Testimonial Logo Wall, Feature Cards, Alternating Video Bands, Case-Study Tabs |
| **Sculpt (Conference)** | `/sculpt` | Video Hero + Animated Wordmark, Stacked Colour Sections, Speaker Marquee Rails, Filterable Agenda + Dialogs, Ticket Card, FAQ Accordion, Sponsor Wall, Live Countdown |
| **Minerva AI** | `/minerva` | Hero, Terminal / Code Preview, Autonomous Agent Cards, Context Engine, Stories Slider, Security, Footer |
| **Pallet** | `/pallet` | Hero, Animated Reveal Sections, Badge Grids, Community CTA |
| **Planhat** | `/planhat` | SaaS Hero, Feature Showcase Rows, Newsletter Signup Form, Enterprise CTA |
| **LearnLab (Gamification)** | `/learn` | Duolingo-style Sidebar, Gamified Stats Bar, Lesson Path with Units, Quiz Engine, Mascot, Right Rail Widgets |
| **NOON WORLD (Shopify DTC)** | `/noon` (+ `/noon/collections/all`, `/noon/products/[handle]`, `/noon/pages/science`, `/noon/pages/herbal-index`, `/noon/pages/faq`) | Marquee Banner + Mask-Icon Header, Glass Mobile Drawer, Full-bleed Hero + Trust Marquee, Product Tiles, Big Statements, Scroll-Reveal, Editorial Shop Grid (fitted rows), PDP (crossfade Gallery, Subscribe/Single Purchase Form, Best-For Accordion, Quote Cards, rAF Ingredient Marquee), Flip-Card Herbal Index, FAQ, Store Locator shell, 3-step Newsletter Modal, Empty Bag Drawer, Dual Footer |
| **Crosswalk (legal + tech consultancy)** | `/crosswalk` | Stripe-mask Page Reveal, Sticky Blueprint Hero (22-piece machine assembly), Scroll-scrubbed Char/Word Reveals, 300vh Pinned Quote with Staircase Stripe Wipes, Rotating Value Graphics, Alternating Services Grid, Team Grid + Slide-in Profile Cards, 600vw Horizontal Story Slider, Scanning-mask Machine Drawing, Full-height Contact Footer, Cookie Banner |
| **Leome & Partners (law firm)** | `/leome` | Preloader + Staggered Hero Entrance, Sticky Hero with Scroll-Scale, Full-screen Parallax Panels, Clip-path Fullscreen Nav + Char-roll Links, Staggered Expertise Tiles with Hover Reveal, Cursor-follow Bubble over Insight Cards, Fit-to-width Footer Wordmark |
| **CURA Climate (cement decarbonization)** | `/cura` | Preloader (4-layer wordmark drop + rolling % counter), Timed Hero Entrance (orange panel rise, h1 line stagger, nav drop), Bracket-corner Buttons, Vertical Rail Grid (difference blend), Sticky Statement Swap (word-masked scrub), 250vh Pinned Video Scrub (scale .4→1.3 + darken + copy fade) over a Giant Marquee, Fade Feature Slider with Rising Headline + Bar Pagination, Partner Cards with Hover Photo/Logo Swap, Plus-mark Divider, Alternating 1fr/.65fr Press Rows with Parallax Images, Rock-flanked CTA Panel, Footer with Staggered 4-layer Wordmark |
| **Wispr Flow (Voice-to-Text AI)** | `/wisprflow` (`?tab=dictation\|notetaker\|business\|pricing\|lab`) | Warm `#FFFFEB` Lumen Canvas + `EB Garamond` / `Figtree` / `JetBrains Mono`, Floating Pill `WisprHeader` (`Dictation \| Notetaker` Segmented Switcher + `WavyButton` Char-Wave Hover Ripple), Interactive `HeroSpeechRibbon` Curved SVG `<textPath>` Transformation, Scroll-Scrubbed `ScrollCornerSection` (`0→80px` Radius Morph), `4x Faster` Split Comparison (`45` vs. `220 wpm`), Interactive `HowItWorksStage`, Sticky `FeatureShowcase` (Languages, Live Dictionary Adder, Voice Snippets, Tone Rewriter), Privacy Seals & `Canto-2` Benchmarks, 3D Cylindrical `TestimonialsDeck`, Split `#034F46` / `#E4E4D0` FAQ Panel, Runner CTA + Giant `Flow` Wordmark Footer, and Full `Notetaker`, `Business`, `Pricing` (Monthly/Annual Toggle + Matrix), & `Lab` Sub-views |
| **OriginKit (AI Site Builder)** | `/originkit` | Dark `#000` Canvas + Fiery Silk-Curtain Glow + `Inter` / `JetBrains Mono` / `Switzer`, Interactive macOS `AppWorkbench` (`Layers`, `Canvas` 6-frame Builder + Add Frame, `Data` 3-table Spreadsheet w/ Filter, `Analytics` Telemetry w/ Chart, Country Breakdown & Traffic AI Prompts, + Live Claude Chat Composer), Metallic-Amber `Built with OriginKit` 3-Row Showcase Marquee, Interactive 11-Node `CreativeEngineSection` Hub-and-Spoke Signal Circuit + Web Audio Chime, Scroll-Scrubbed `GoalRevealSection`, Perforated Cream `BottomTicketCtaSection`, & Invite-Only Beta `InviteModal` (`OK-XXXX-XXXX`) |
| **Venetian Nail Spa (Luxury Salon & Head Spa)** | `/venetianspa` (`?page=home\|about\|services\|headspa\|location\|gift-card\|policy`) | Warm Cream `#ECE8DF` + Venetian Gold `#B69F64` + Sand `#CEC6B3` Palette & `Beautique Display` / `Inter-V`, Transparent-to-Cream `VenetianHeader` + Mobile Gradient Drawer, Full-Bleed `hero.mov` Hero w/ Arched Crown Transition, Canal-Faded `ArchedPhilosophySection`, Interactive `SensoryCarouselSection`, Pinned `EveryDetailPinnedSection`, `@VENETIANSPA.CA` Instagram Reel Strip + Lightbox Modal, Arched `PinnedReviewsSection`, Rounded Gold `VenetianFooter`, `BookingModal`, & Complete `About`, `Services & Drinks` (10-Item FAQ Accordion), `Headspa`, `Location`, `Gift Card`, & `Policy` Sub-views |

---

## 📂 Project Structure

```
D:\Design_component_library/
├── src/
│   ├── app/                    # Next.js routes & showcase pages
│   │   ├── (learnlab)/         # Gamified app pages (learn, quests, shop, etc.)
│   │   ├── clay/               # Clay clone page & layout (+ clay-for-marketing)
│   │   ├── gahan/              # Gahan Rao Portfolio (+ WebGL shader carousel & effects)
│   │   ├── lark/               # Lark Superapp & VC Meeting Room
│   │   ├── meet/               # Google Meet (GM3 Workspace, Room & In-person notes)
│   │   ├── minerva/            # Minerva page & layout
│   │   ├── noon/               # NOON WORLD Shopify DTC suite
│   │   ├── originkit/          # OriginKit macOS AI Builder
│   │   ├── pallet/             # Pallet page & layout
│   │   ├── planhat/            # Planhat page & layout
│   │   ├── rachelchen/         # Rachel Chen Aesthetic Portfolio
│   │   ├── ritik/              # Ritik Goyal AI-Native B2B Portfolio & Case Studies
│   │   ├── sculpt/             # Sculpt conference page
│   │   ├── shreeya/            # Shreeya Desai Editorial Portfolio & Case Studies
│   │   ├── venetianspa/        # Venetian Nail Spa & Head Spa Suite
│   │   ├── webex/              # Webex Unified App & Meetings
│   │   ├── wisprflow/          # Wispr Flow Voice-to-Text AI & Sub-views
│   │   ├── zoom/               # Zoom Workplace & CTA suite
│   │   ├── globals.css         # OKLCH color tokens, typography & animations
│   │   ├── layout.tsx          # Root font definitions & styling
│   │   └── page.tsx            # Main showcase home (Companion Energy)
│   ├── components/
│   │   ├── sites/              # Categorized modular site suites
│   │   │   ├── aesthetic-portfolio/
│   │   │   │   ├── gahan/      # Gahan Rao WebGL effects portfolio suite
│   │   │   │   ├── rachel-chen/ # Rachel Chen portfolio & case study templates
│   │   │   │   ├── ritik/      # Ritik Goyal Bayer-dither, TL;DR & pixel-city suite
│   │   │   │   └── shreeya/    # Shreeya Desai editorial + googly-eye/arc suite
│   │   │   ├── video-conference/
│   │   │   │   ├── lark/       # Lark Superapp & VC Room suite
│   │   │   │   ├── meet/       # Google Meet GM3 Workspace suite
│   │   │   │   ├── webex/      # Webex Momentum Dark suite
│   │   │   │   └── zoom/       # Zoom Workplace & CTA suite
│   │   │   └── saas-products/
│   │   │       ├── clay/       # Clay (+ marketing, blog, livestreams, audiences)
│   │   │       ├── companion-energy/
│   │   │       ├── crosswalk/
│   │   │       ├── cura/
│   │   │       ├── learn-lab/
│   │   │       ├── leome/
│   │   │       ├── minerva/
│   │   │       ├── noon/
│   │   │       ├── originkit/  # OriginKit AI Site Builder, Workbench, Circuit Engine & Ticket CTA suite
│   │   │       ├── pallet/
│   │   │       ├── planhat/
│   │   │       ├── sculpt/
│   │   │       ├── venetian-spa/ # Venetian Nail Spa, Arched Editorial, Headspa & Booking suite
│   │   │       └── wispr-flow/ # Wispr Flow Voice AI, Curved Ribbon & 3D Testimonials suite
│   │   └── ui/                 # Base UI primitives (button, etc.)
│   └── lib/
│       └── utils.ts            # 'cn' class merging helper
├── docs/
│   └── research/               # Inspection notes & token inventories
└── public/
    └── sites/                  # High-res images, SVGs, fonts, posters & videos
```

---

## 🧩 How to Reuse Components in New Projects

1. **Grab the Component:** Copy the component file (e.g. `src/components/sites/saas-products/clay/Hero.tsx` or `src/components/sites/video-conference/zoom/MeetingRoomView.tsx`) into your new project.
2. **Grab Assets:** If the component references `/sites/<name>/...`, copy the matching assets from `public/sites/<name>/` into your new project's `public/` folder.
3. **Styles & Tokens:** Check `src/app/globals.css` for any required OKLCH color variables or utility classes used by the component.
4. **Utility:** Ensure you have the `cn()` helper from `src/lib/utils.ts`.

---

## 🎛️ Design Tokens by Collection

Each collection namespaces its tokens in `src/app/globals.css` so suites can sit
in one app without colliding:

| Prefix | Collection |
| :--- | :--- |
| `ce-` | Companion Energy |
| `cy-` | Clay (incl. Clay for Marketing) |
| `mv-` | Minerva |
| `ph-` | Planhat |
| `pl-` | Pallet |
| `sc-` | Sculpt |
| `nw-` | NOON WORLD |
| `lm-` | Leome & Partners |
| `cw-` | Crosswalk |
| `cu-` | CURA Climate |
| `wx-` | Webex (Video Conference) |
| `gm-` | Google Meet (Video Conference) |
| `lk-` | Lark (Video Conference) |
| `zm-` | Zoom Workplace (Video Conference) |
| `rc-` | Rachel Chen (Aesthetic Portfolio) |
| `gn-` | Gahan Rao (Aesthetic Portfolio) |
| `sd-` | Shreeya Desai (Aesthetic Portfolio) |
| `rg-` | Ritik Goyal (Aesthetic Portfolio) |
| `wf-` | Wispr Flow (SaaS Product) |
| `ok-` | OriginKit (SaaS Product) |
| `vs-` | Venetian Nail Spa (SaaS Product Showcase) |

Sculpt also ships its own utility layer (`.sc-container`, `.sc-h1`…`.sc-h3`,
`.sc-text-*`, `.sc-eyebrow`, `.sc-btn`, `.sc-marquee-y`), so most Sculpt
components only need `globals.css` plus their own file.

### Notes on the newer suites

- **Clay for Marketing** reuses Clay's `Nav`, `Footer`, `Button` and `Container`.
  `Nav` takes an optional `offsetTop` (for pages that stack a banner above it)
  and `Footer` an optional `primaryCta` — both default to the original
  behaviour, so the existing `/clay` page is unchanged.
- **Sculpt** substitutes the proprietary Roobert family with Plus Jakarta Sans
  and JetBrains Mono, which the Clay suite already loads — it adds no new font
  payload.
- Both suites use Webflow's breakpoints (992 / 768 / 480) via Tailwind
  arbitrary variants rather than the default scale. Note Tailwind v4 compiles
  `max-[N]` to *below* N, so a `max-width: 991px` rule is written `max-[992px]:`.
- **CURA Climate** scales the root font-size with the viewport while its page
  is mounted (`:root:has(.cu-root)`, the Webflow fluid-rem recipe), so its
  rem-based utilities track the live site 1:1. Body is Geist from Google Fonts
  (as on the live site); the proprietary PP Frama display face is substituted
  with Outfit. All motion is CSS keyframes (load timeline) plus a `--p`
  scroll-progress variable (`ScrollProgress`, with a `sticky` mode that measures
  the scrub range of a pinned child) — no GSAP/Lenis/Swiper. The hero loop video
  is a Vimeo progressive MP4 whose signed URL expires; re-run the download script
  if `public/sites/cura/loop.mp4` is missing.
