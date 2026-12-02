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

---

## 📂 Project Structure

```
D:\Design_component_library/
├── src/
│   ├── app/                    # Next.js routes & showcase pages
│   │   ├── (learnlab)/         # Gamified app pages (learn, quests, shop, etc.)
│   │   ├── clay/               # Clay clone page & layout (+ clay-for-marketing)
│   │   ├── lark/               # Lark Superapp & VC Meeting Room
│   │   ├── meet/               # Google Meet (GM3 Workspace, Room & In-person notes)
│   │   ├── minerva/            # Minerva page & layout
│   │   ├── pallet/             # Pallet page & layout
│   │   ├── planhat/            # Planhat page & layout
│   │   ├── sculpt/             # Sculpt conference page
│   │   ├── webex/              # Webex Unified App & Meetings
│   │   ├── zoom/               # Zoom Workplace & CTA suite
│   │   ├── globals.css         # OKLCH color tokens, typography & animations
│   │   ├── layout.tsx          # Root font definitions & styling
│   │   └── page.tsx            # Main showcase home (Companion Energy)
│   ├── components/
│   │   ├── sites/              # Categorized modular site suites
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
│   │   │       ├── pallet/
│   │   │       ├── planhat/
│   │   │       └── sculpt/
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
