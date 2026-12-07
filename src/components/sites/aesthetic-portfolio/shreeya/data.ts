import type { CaseStudyData, ProjectSummary, ShreeyaProjectSlug } from "./types";

export const HERO_CYCLER_SLOTS: [string[], string[], string[]] = [
  [
    "/sites/shreeya/hero/c1-1.jpg",
    "/sites/shreeya/hero/c1-2.jpg",
    "/sites/shreeya/hero/c1-3.jpg",
  ],
  [
    "/sites/shreeya/hero/c2-1.jpg",
    "/sites/shreeya/hero/c2-2.jpg",
    "/sites/shreeya/hero/c2-3.jpg",
  ],
  [
    "/sites/shreeya/hero/c3-1.jpg",
    "/sites/shreeya/hero/c3-2.jpg",
    "/sites/shreeya/hero/c3-3.jpg",
  ],
];

export const SHREEYA_PROJECTS: ProjectSummary[] = [
  {
    slug: "wibey",
    title: "Wibey",
    subtitle: "Walmart Global Tech internal AI assistant redesign",
    image: "/sites/shreeya/projects/wibey.png",
    group: "selected",
    aspectClass: "aspect-[784/589]",
  },
  {
    slug: "policyvisualizer",
    title: "Policy Visualiser",
    subtitle: "Linux Identity Directory access policy visual mapping",
    image: "/sites/shreeya/projects/policyvisualizer.png",
    group: "selected",
    aspectClass: "aspect-[516/410]",
  },
  {
    slug: "defenderx",
    title: "DefenderX",
    subtitle: "Enterprise cloud identity and security control center",
    image: "/sites/shreeya/projects/defenderx.png",
    group: "selected",
    aspectClass: "aspect-[784/589]",
  },
  {
    slug: "credentialmanagement",
    title: "Credential Management",
    subtitle: "Automated token rotation & secrets lifecycle workflows",
    image: "/sites/shreeya/projects/credentialmanagement.png",
    group: "selected",
    aspectClass: "aspect-[516/410]",
  },
  {
    slug: "traces",
    title: "Traces",
    subtitle: "Spatial memory trails & location storytelling companion",
    image: "/sites/shreeya/projects/traces.png",
    group: "other",
    aspectClass: "aspect-[16/10]",
  },
  {
    slug: "tokenmind",
    title: "Token Mind",
    subtitle: "Real-time AI prompt quality analyzer inside Wibey",
    image: "/sites/shreeya/projects/tokenmind.png",
    group: "other",
    aspectClass: "aspect-[16/10]",
  },
  {
    slug: "sharedsecrets",
    title: "Shared Secrets",
    subtitle: "Peer-to-peer curated study & academic knowledge platform",
    image: "/sites/shreeya/projects/sharedsecrets.png",
    group: "other",
    aspectClass: "aspect-[16/10]",
  },
];

export const ABOUT_STATEMENT =
  "Hi, I'm Shreeya, a Product Designer and Software Engineer II at Walmart Global Tech. I design thoughtful digital experiences and enjoy bridging design with engineering. Lately, I've been exploring vibe coding to bring ideas to life faster. Outside of work, I'm usually on a badminton court, making art, caring for my plants, or discovering a new café.";

export const ARC_CAROUSEL_IMAGES: string[] = Array.from(
  { length: 19 },
  (_, idx) => `/sites/shreeya/arc/arc-${String(idx + 1).padStart(2, "0")}.jpg`
);

export const RESUME_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1dggSGXYxUtvrE7CAW48dCe-q7edtZ8OK";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/shreeya-desai-997884202/";

export const CASE_STUDIES: Record<ShreeyaProjectSlug, CaseStudyData> = {
  wibey: {
    slug: "wibey",
    title: "Wibey",
    summary:
      "Wibey is Walmart's internal AI assistant, used across Walmart Global Tech. As it moved into its next version, three designers had already researched one piece of it, the sessions panel and sidebar, and I was brought in to bring that to life. The scope didn't stay there. Once the panel was in motion, it pulled in the rest of the product: Library, Documentation, Settings, Metrics, Catalog, and a brand new concept threaded through all of them, Workspaces.",
    role: "UX Designer II",
    duration: "1-2 months",
    audioSrc: "/sites/shreeya/wibey/story.mp3",
    heroImage: "/sites/shreeya/wibey/hero.png",
    fullCaseStudyUrl: "https://shreeyadesai.com/showcase/wibey/wibey-casestudy",
    challengeTitle: "The work existed. The structure didn’t.",
    challengeParagraphs: [
      "Wibey had grown feature by feature, and it showed. This wasn't a fix for one broken flow. The redesign was about making Wibey genuinely good to use: clean, readable, and fast, with new features that let people enjoy the experience and get their work done without friction.",
    ],
    solutions: [
      {
        id: "chat",
        title: "Chat",
        lead: "Switch conversations without losing your place.",
        body: [
          "Merged two nav items, New Chat and Sessions, into one, since switching context meant fully leaving the current chat. Opening Chat now surfaces a sessions panel grouped by date or workspace, with a sources card, artefacts card, and timeline built in. Building this into the prototype meant working through how session state persists across the merged view, not just how it looks.",
        ],
        mediaType: "video",
        mediaSrc: "/sites/shreeya/wibey/chat.mp4",
      },
      {
        id: "workspaces",
        title: "Workspaces",
        lead: "One shared home for the whole team's work.",
        body: [
          "A new concept: a shared home for a team's conversations, attachments, and artefacts. Built into existing surfaces rather than its own page — chats, Library, and CI/CD are all scoped to a workspace, so it doesn't add another destination to check. Creation and invite flows are still being defined.",
        ],
        mediaType: "video",
        mediaSrc: "/sites/shreeya/wibey/workspaces.mp4",
      },
      {
        id: "library",
        title: "Library",
        lead: "Everything you made, minus the clutter.",
        body: [
          "Attachments and artefacts existed before with no context — you couldn't tell where anything came from. Restructured to trace every item back to its origin, workspace and chat, with better filtering, more context per item, and a stronger visual quality bar than before.",
        ],
        mediaType: "split",
        splitBefore: "/sites/shreeya/wibey/split1-a.png",
        splitAfter: "/sites/shreeya/wibey/split1-b.png",
        splitBeforeLabel: "Before",
        splitAfterLabel: "Redesigned Library",
        extraImage: "/sites/shreeya/wibey/library.png",
      },
      {
        id: "documentation",
        title: "Documentation",
        lead: "Answers, not another link to click.",
        body: [
          "Info used to be scattered across pages and external links with no single source of truth. Unified it into one page with everything a user needs. Pulled FAQs from real questions asked in page comments, Slack, and Confluence. Added a quick-ask feature, a page-scoped chat, for anything still missing.",
        ],
        mediaType: "video",
        mediaSrc: "/sites/shreeya/wibey/metrics.mp4",
      },
      {
        id: "metrics",
        title: "Metrics",
        lead: "The same data, finally easy to read.",
        body: [
          "The numbers belonged to other teams, not ours to change. What was ours: how people reach and explore that data. Redesigned filtering, layout, and pathways to related metrics, turning a noisy page into a navigable one.",
        ],
        mediaType: "split",
        splitBefore: "/sites/shreeya/wibey/split2-a.png",
        splitAfter: "/sites/shreeya/wibey/split2-b.png",
        splitBeforeLabel: "Legacy View",
        splitAfterLabel: "New Metrics Experience",
      },
      {
        id: "catalog",
        title: "Catalog",
        lead: "Try before you leave the page.",
        body: [
          "Was a read-only meta-registry pointing to a separate platform — users could look but never act. Rebuilt inside Wibey as fully interactive: try an artefact, duplicate it, or adopt it as-is, because passive discovery wasn't enough.",
        ],
        mediaType: "video",
        mediaSrc: "/sites/shreeya/wibey/catalog.mp4",
      },
      {
        id: "create",
        title: "Create",
        lead: "Build together, without leaving Wibey.",
        body: [
          "Creating an artefact meant leaving for Studio, with no way to collaborate. Brought creation into Wibey and paired it with Workspaces, so teams build together in real time instead of across disconnected tools.",
        ],
        mediaType: "video",
        mediaSrc: "/sites/shreeya/wibey/create.mp4",
      },
      {
        id: "quick-chat",
        title: "Quick Chat",
        lead: "A chat window that follows you, not the other way around.",
        body: [
          "Conversations felt locked to one screen. Hovering the sidebar chat icon now opens recent chats and a new chat button from anywhere, launching a floating window you can resize, drag, and dock.",
        ],
        mediaType: "video",
        mediaSrc: "/sites/shreeya/wibey/quickchat.mp4",
      },
      {
        id: "cicd",
        title: "CICD",
        lead: "Seeing the whole pipeline, not just reading it.",
        body: [
          "Pipeline Visualizer existed, but outside Wibey, and an earlier in-Wibey version told the story as a scrolling log — clear for one incident, but hard to read at a glance across five parallel-running stages. I rebuilt it as a visual, node-based canvas, each stage expandable into its real steps, with a footer panel for full detail on demand. Warnings and errors now surface directly on the canvas, visible before you even drill in.",
        ],
        mediaType: "video",
        mediaSrc: "/sites/shreeya/wibey/cicd.mp4",
      },
    ],
    howItCameTogether:
      "Rather than stopping at static screens, we vibe coded all of this into a working prototype: functional, clickable, close to real behaviour instead of just a picture of it. That made it much easier for product, engineering, and design to actually collaborate. Engineering could see how something behaved instead of guessing from a mockup, and design decisions could be tested and argued over in something that felt real, not just implied.",
    impactHeading: "Why this matters.",
    impactCards: [
      { title: "Faster switching.", detail: "Fewer clicks to switch conversations or trace a source" },
      { title: "Shared workspaces.", detail: "Teams build together in one shared workspace instead of scattered tools." },
      { title: "One tool, not three", detail: "No more leaving Wibey to create in Studio or browse the Catalog elsewhere." },
      { title: "Fewer repeat questions.", detail: "Ask Wibey and FAQs from real threads answer things before they're asked twice." },
      { title: "Cleaner pages.", detail: "Library, Settings, and Metrics are faster to scan and easier to use." },
      { title: "Chat, anywhere.", detail: "Chats are reachable from anywhere, without breaking your flow." },
    ],
    reflectionTitle: "What I’d take forward.",
    reflectionParagraphs: [
      "This project taught me to work with a scope that keeps moving. I joined to help with the sessions panel and sidebar, and ended up shaping Library, Documentation, Settings, Metrics, and Catalog too. It also meant designing around constraints I didn't control, like Metrics, where only the experience around the data was mine to shape. Vibe coding the prototype turned a lot of \"I think this could work\" conversations into \"let's just try it\" ones, a habit I want to keep.",
    ],
  },
  tokenmind: {
    slug: "tokenmind",
    title: "TokenMind",
    summary:
      "TokenMind is a real-time prompt quality analyzer built directly inside Wibey, Walmart's AI assistant used by 10,000+ engineers every day. It scores prompts 1–100 as you type, flags up to 7 types of issues, and routes you to the right AI model — all before you hit send. It was designed and prototyped in one week during a Walmart internal hackathon.",
    role: "UX Designer II",
    duration: "1 week",
    audioSrc: "/sites/shreeya/tokenmind/story.mp3",
    heroImage: "/sites/shreeya/tokenmind/hero.png",
    challengeTitle:
      "How might we help engineers write better AI prompts in the moment they're typing, so they get higher-quality responses without needing to learn prompt engineering first?",
    challengeParagraphs: [
      "Every day, 10,000+ engineers at Walmart open Wibey and type a prompt. Most of them are doing it wrong without knowing it. Not because they don't care. Because there is no feedback. A prompt goes in. An output comes back. If the output is vague, incomplete, or off-target, the engineer tries again. And again. Each retry burns tokens and compounds waste.",
    ],
    challengeBullets: [
      "Engineers write prompts with vague language, missing context, no format, no persona, no constraints, no examples, or over-length",
      "There is no real-time feedback mechanism between typing and sending",
      "The only signal is the output — and by then, the tokens are spent",
      "Bad prompts also get routed to expensive models, compounding the waste ($100K–$500K/year estimated overspend)",
    ],
    challengeClosing: "The scale made the silence expensive.",
    solutions: [
      {
        id: "tokenmind-solution",
        title: "TokenMind",
        lead: "Embedded feedback right inside the input field.",
        body: [
          "TokenMind lives where the prompt is written. No new tool, no new tab, no training course. It works in real time as the engineer types: scoring 1–100, flagging 7 prompt issue categories, and routing to the right model automatically.",
          "From vague to optimized in under 10 seconds — zero prompt engineering expertise required.",
        ],
        mediaType: "video",
        mediaSrc: "/sites/shreeya/tokenmind/demo.mp4",
        extraImage: "/sites/shreeya/tokenmind/demo.png",
      },
    ],
    impactHeading: "Why this matters.",
    impactTable: [
      { metric: "Annual savings potential", value: "~$500K" },
      { metric: "Prompt issue types detected", value: "7" },
      { metric: "Prompt retries", value: "Zero — fix before you send" },
      { metric: "Expertise required", value: "None" },
      { metric: "Engineers reached", value: "10,000+" },
    ],
    reflectionTitle: "What I’d take forward.",
    reflectionParagraphs: [
      "One week forces decisions. There is no time to refine indefinitely — you ship the clearest version of the idea, not the most polished one.",
      "The design decision that held the project together was embedding inside Wibey rather than building something standalone. The insight was not technical; it was knowing feedback belongs inside the input field right before a user hits send.",
    ],
  },
  policyvisualizer: {
    slug: "policyvisualizer",
    title: "Policy Visualiser",
    summary:
      "Visual access-policy explorer built for Walmart Global Tech's Linux Identity Directory Services (LI-DS), transforming dense host-group rules into an intuitive scannable table and visual relationship map.",
    role: "UX Designer II",
    duration: "6 weeks",
    heroImage: "/sites/shreeya/projects/policyvisualizer.png",
    challengeTitle: "Complex Linux access policies buried in tables and CLI lookups.",
    challengeParagraphs: [
      "Engineers auditing who can access production Linux servers had to cross-reference host groups, sudo rules, and directory hierarchies manually across legacy tables.",
    ],
    solutions: [
      {
        id: "policy-explorer",
        title: "Policy Visualiser",
        lead: "Interactive host group filtering and rule inspection.",
        body: [
          "Unified searchable policy rows, host group pills, and clear access scope drawers so platform engineers can audit production access rules in seconds.",
        ],
      },
    ],
    impactHeading: "Why this matters.",
    impactCards: [
      { title: "Fast security audits", detail: "Inspect host-group inheritance and sudo privileges in a single view." },
      { title: "Reduced CLI dependency", detail: "Self-serve policy verification without writing LDAP queries." },
    ],
    reflectionTitle: "What I’d take forward.",
    reflectionParagraphs: [
      "Enterprise developer tools benefit enormously from typography hierarchy and forgiving inline filters over dense raw tables.",
    ],
  },
  defenderx: {
    slug: "defenderx",
    title: "DefenderX",
    summary:
      "Unified security governance and identity protection workspace for engineering teams, consolidating posture alerts, access requests, and policy enforcement.",
    role: "UX Designer II",
    duration: "8 weeks",
    heroImage: "/sites/shreeya/projects/defenderx.png",
    challengeTitle: "Security alerts fragmented across multiple dashboards.",
    challengeParagraphs: [
      "Developers needed actionable security context right inside their workflow instead of chasing separate compliance portals.",
    ],
    solutions: [
      {
        id: "defender-ui",
        title: "Security Posture Hub",
        lead: "Clarifying risk priority and remediation actions.",
        body: [
          "Created clear severity indicators, guided remediation flows, and unified audit logs inside DefenderX.",
        ],
      },
    ],
    impactHeading: "Why this matters.",
    impactCards: [
      { title: "Faster triage", detail: "Surfaced critical security fixes with one-click remediation context." },
      { title: "Consistent design language", detail: "Aligned multi-team tooling under one shared component system." },
    ],
    reflectionTitle: "What I’d take forward.",
    reflectionParagraphs: [
      "Security UX succeeds when the safest action is also the easiest path for an engineer.",
    ],
  },
  credentialmanagement: {
    slug: "credentialmanagement",
    title: "Credential Management",
    summary:
      "Streamlined service-account secrets rotation and credential lifecycle workflows designed to prevent expired tokens and human error.",
    role: "UX Designer II",
    duration: "4 weeks",
    heroImage: "/sites/shreeya/projects/credentialmanagement.png",
    challengeTitle: "Manual key rotation caused avoidable service outages.",
    challengeParagraphs: [
      "Teams lacked visibility into upcoming credential expirations and safe staged rollout controls.",
    ],
    solutions: [
      {
        id: "rotation-flow",
        title: "Lifecycle & Rotation Flows",
        lead: "Zero-downtime secret rotation tracking.",
        body: [
          "Introduced clear expiration timelines, validation checks, and one-click dual-secret rotation controls.",
        ],
      },
    ],
    impactHeading: "Why this matters.",
    impactCards: [
      { title: "Zero-surprise expirations", detail: "Proactive warnings before production tokens expire." },
      { title: "Safer rollouts", detail: "Guided step-by-step secret verification before revoking old credentials." },
    ],
    reflectionTitle: "What I’d take forward.",
    reflectionParagraphs: [
      "High-risk infrastructure actions require calm, explicit confirmation states without slowing down everyday operators.",
    ],
  },
  traces: {
    slug: "traces",
    title: "Traces",
    summary:
      "An intimate mobile concept exploring how spatial memories, photos, and personal notes anchor to physical locations over time.",
    role: "Product Designer",
    duration: "3 weeks",
    heroImage: "/sites/shreeya/projects/traces.png",
    challengeTitle: "Photo libraries capture moments, but lose the atmosphere of a place.",
    challengeParagraphs: [
      "Explored expressive glass surfaces and tactile map pin transitions to turn everyday walks and travels into a living memory archive.",
    ],
    solutions: [
      {
        id: "traces-concept",
        title: "Tactile Memory Stream",
        lead: "Spatial breadcrumbs meets photo journaling.",
        body: [
          "Prototyped playful micro-interactions, ambient blurs, and location clustering for personal reflection.",
        ],
      },
    ],
    impactHeading: "Why this matters.",
    impactCards: [
      { title: "Playful visual craft", detail: "Focused on emotional resonance over utility checklists." },
    ],
    reflectionTitle: "What I’d take forward.",
    reflectionParagraphs: [
      "Consumer experiments keep interaction intuition sharp for enterprise work too.",
    ],
  },
  sharedsecrets: {
    slug: "sharedsecrets",
    title: "Shared Secrets",
    summary:
      "Community-driven university study hub helping engineering freshmen discover curated notes, past papers, and peer guidance cleanly.",
    role: "Creator & Designer",
    duration: "Side Project",
    heroImage: "/sites/shreeya/projects/sharedsecrets.png",
    challengeTitle: "First-year students struggled to find trustworthy notes across scattered chat groups.",
    challengeParagraphs: [
      "Designed and shipped a clean web platform organizing subject notes, syllabus guides, and senior tips in one accessible directory.",
    ],
    solutions: [
      {
        id: "notes-hub",
        title: "Subject Directory & Illustration System",
        lead: "Friendly visual organization across engineering courses.",
        body: [
          "Built subject cards across Python, Physics, MVC, and Basic Electrical Engineering with custom illustrations and instant previews.",
        ],
      },
    ],
    impactHeading: "Why this matters.",
    impactCards: [
      { title: "Student adoption", detail: "Shared widely across incoming batches to streamline exam prep." },
    ],
    reflectionTitle: "What I’d take forward.",
    reflectionParagraphs: [
      "Building end-to-end as both designer and developer shaped how I prototype interactive products today.",
    ],
  },
};
