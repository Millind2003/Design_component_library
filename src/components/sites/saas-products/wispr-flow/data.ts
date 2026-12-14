import type {
  FaqItem,
  FeatureItem,
  HeroRibbonSample,
  HowItWorksStep,
  LabArticle,
  PricingMatrixRow,
  PricingTier,
  TestimonialCard,
  TonePresetKey,
  WisprTabId,
} from "./types";

export const WISPR_PATHS = {
  logoWordmark: "/sites/wispr-flow/seo/navbar_logo.svg",
  footerWordmark: "/sites/wispr-flow/images/flow-wordmark.svg",
  footerRunnerBg: "/sites/wispr-flow/images/footer_cta.webp",
  bizRunnerBg: "/sites/wispr-flow/images/biz_footer_cta.webp",
  flowCardPhoto: "/sites/wispr-flow/images/flow-card.webp",
  wdBorder: "/sites/wispr-flow/images/wd-border.svg",
  notetakerCard: "/sites/wispr-flow/images/nt-card-img.webp",
  labsHeroBg: "/sites/wispr-flow/images/labs-hero-bg2.webp",
  privateSticker: "/sites/wispr-flow/images/private-sticker.svg",
  faqLogo: "/sites/wispr-flow/seo/faq-wispr-logo.svg",
  appleDark: "/sites/wispr-flow/images/apple_symbol-dark.svg",
  windowsIcon: "/sites/wispr-flow/images/windows.svg",
  androidIcon: "/sites/wispr-flow/images/Android.svg",
  flowBar: "/sites/wispr-flow/images/Flowbar.svg",
} as const;

export const ENTERPRISE_LOGOS = [
  { name: "Amazon", src: "/sites/wispr-flow/images/amazon-lumen.svg", width: 92 },
  { name: "Notion", src: "/sites/wispr-flow/images/notion-lumen.svg", width: 88 },
  { name: "Klarna", src: "/sites/wispr-flow/images/klarna-lumen.svg", width: 88 },
  { name: "Groupon", src: "/sites/wispr-flow/images/groupon-lumen.svg", width: 102 },
  { name: "Vercel", src: "/sites/wispr-flow/images/vercel-lumen.svg", width: 92 },
  { name: "Mercury", src: "/sites/wispr-flow/images/mercury-lumen.svg", width: 108 },
  { name: "Turing", src: "/sites/wispr-flow/images/turing-light.svg", width: 86 },
  { name: "Microsoft", src: "/sites/wispr-flow/images/microsoft-lumen.svg", width: 112 },
] as const;

export const HERO_RIBBON_SAMPLES: HeroRibbonSample[] = [
  {
    id: "product-sync",
    label: "Slack / Design review",
    rawSegments: [
      { text: "Hey Sarah, ", kind: "plain" },
      { text: "uh, ", kind: "filler" },
      { text: "let's move the launch review to Tuesday at 2 PM — ", kind: "plain" },
      { text: "actually make that Wednesday ", kind: "correction" },
      { text: "so engineering finishes the audio pipeline tests.", kind: "plain" },
    ],
    cleanedOutput:
      "Hey Sarah, let's move the launch review to Wednesday at 2 PM so engineering finishes the audio pipeline tests.",
    durationLabel: "4.8 sec · 220 wpm",
  },
  {
    id: "cursor-spec",
    label: "Cursor / Prompt",
    rawSegments: [
      { text: "Um refactor the webhook handler ", kind: "filler" },
      { text: "so failed signature checks return 401 ", kind: "plain" },
      { text: "wait no return 403 ", kind: "correction" },
      { text: "and log the request ID without storing raw payloads.", kind: "plain" },
    ],
    cleanedOutput:
      "Refactor the webhook handler so failed signature checks return 403 and log the request ID without storing raw payloads.",
    durationLabel: "5.2 sec · 218 wpm",
  },
  {
    id: "investor-note",
    label: "Gmail / Follow-up",
    rawSegments: [
      { text: "Thanks for making time today ", kind: "plain" },
      { text: "um I'm attaching the Q2 deck ", kind: "filler" },
      { text: "along with Aditya's notes on retention and enterprise rollout.", kind: "plain" },
    ],
    cleanedOutput:
      "Thanks for making time today. I'm attaching the Q2 deck along with Aditya's notes on retention and enterprise rollout.",
    durationLabel: "4.1 sec · 224 wpm",
  },
];

export const SPEED_COMPARISON = {
  keyboardWpm: 45,
  keyboardSample:
    "Hey Sarah — can we push tomorrow's roadmap sync by 30 mins? Wait let me rephrase that, I want to make sure Design and Infra both review the benchmark numbers before we lock Q3 scope...",
  flowWpm: 220,
  flowSample:
    "Hey Sarah — let's push tomorrow's roadmap sync by 30 minutes so Design and Infra can review the benchmark numbers before we lock Q3 scope.",
} as const;

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    id: "speak",
    number: "01",
    title: "Speak naturally",
    summary:
      "Just talk the way you think. Hold your hotkey or tap Flow, and speak without rehearsing sentences.",
    appLabel: "Slack · #launch-ops",
    appAccent: "#034f46",
    rawSpeech:
      "Um, hey team, I think we should ship the new iOS onboarding flow on Thursday — uh actually make that Friday morning so QA has an extra day.",
    highlights: [
      { label: "Um / uh fillers removed", kind: "filler" },
      { label: "Natural pace detected (215 wpm)", kind: "repetition" },
    ],
    finalText:
      "Hey team, I think we should ship the new iOS onboarding flow on Friday morning so QA has an extra day.",
  },
  {
    id: "edits",
    number: "02",
    title: "Edits as you speak",
    summary:
      "Change your mind mid-sentence, backtrack, or pause. Flow removes filler words and keeps only what you meant.",
    appLabel: "Gmail · Compose",
    appAccent: "#ff6c4c",
    rawSpeech:
      "Hi Dillon, let's schedule the architecture review for 10 AM — wait no, make it 11:30 AM PST — and invite Priya from Security.",
    highlights: [
      { label: "Self-correction applied", kind: "correction" },
      { label: "Filler stripped", kind: "filler" },
    ],
    finalText:
      "Hi Dillon, let's schedule the architecture review for 11:30 AM PST and invite Priya from Security.",
  },
  {
    id: "anywhere",
    number: "03",
    title: "Use it anywhere",
    summary:
      "Works everywhere you write — Slack, Gmail, Linear, Notion, Cursor, iMessage, and every browser field.",
    appLabel: "Linear · Issue FLO-412",
    appAccent: "#7f1c34",
    rawSpeech:
      "Bullet points for sprint three: one, cut cold start latency under 200 milliseconds; two, ship German and Spanish auto-switching; three, verify SOC 2 audit logs.",
    highlights: [
      { label: "Auto-formatted list", kind: "repetition" },
      { label: "App context matched", kind: "correction" },
    ],
    finalText:
      "Sprint three priorities:\n1. Cut cold-start latency under 200 ms\n2. Ship German and Spanish auto-switching\n3. Verify SOC 2 audit logs",
  },
];

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: "languages",
    eyebrow: "GLOBAL FLUENCY",
    title: "100+ Languages",
    description:
      "Speak in the language you're thinking in, or switch languages seamlessly mid-thought.",
    image: "/sites/wispr-flow/images/ni-language.svg",
  },
  {
    id: "vocabulary",
    eyebrow: "CUSTOM DICTIONARY",
    title: "Flow learns your vocabulary",
    description:
      "Never correct a colleague's name, jargon, or product acronym twice. Flow remembers automatically.",
    image: "/sites/wispr-flow/images/add-to-dictionary.webp",
  },
  {
    id: "snippets",
    eyebrow: "VOICE SHORTCUTS",
    title: "Save your most used text",
    description:
      "Insert calendar links, bios, code templates, or your LinkedIn URL by speaking a short voice cue.",
    image: "/sites/wispr-flow/images/snippets-v2.webp",
  },
  {
    id: "tone",
    eyebrow: "CONTEXT-AWARE STYLE",
    title: "Make Flow sound like you",
    description:
      "Match the register of the app you're in — formal in executive emails, relaxed in Slack, direct in code prompts.",
    image: "/sites/wispr-flow/images/tone-voice.webp",
  },
];

export const LANGUAGE_DEMOS: Record<
  "English" | "Deutsch" | "Español",
  { badge: string; text: string }
> = {
  English: {
    badge: "EN · Detected automatically",
    text: "Let's finalize the product roadmap before Thursday's design review.",
  },
  Deutsch: {
    badge: "DE · Automatisch erkannt",
    text: "Lass uns die Produkt-Roadmap vor dem Design-Review am Donnerstag abschließen.",
  },
  Español: {
    badge: "ES · Detectado automáticamente",
    text: "Cerremos la hoja de ruta del producto antes de la revisión de diseño del jueves.",
  },
};

export const TONE_DEMOS: Record<
  TonePresetKey,
  { label: string; sample: string; hint: string }
> = {
  formal: {
    label: "Formal",
    sample:
      "Good morning Sarah. Please find the updated enterprise security documentation attached for your review.",
    hint: "Ideal for Gmail, Docs, and executive updates",
  },
  casual: {
    label: "Casual",
    sample:
      "Hey Sarah, just shared the updated security doc — take a quick look when you get a chance!",
    hint: "Ideal for Slack, Teams, and Linear comments",
  },
  "very-casual": {
    label: "Very casual",
    sample: "yo sarah just dropped the updated security doc lmk what u think",
    hint: "Ideal for iMessage and WhatsApp quick replies",
  },
};

export const SECURITY_SEALS = [
  {
    name: "HIPAA",
    subtitle: "Healthcare ready",
    src: "/sites/wispr-flow/images/hipaa-v2.png",
  },
  {
    name: "SOC 2 Type II",
    subtitle: "Audited security",
    src: "/sites/wispr-flow/images/soc2-v2.png",
  },
  {
    name: "ISO 27001",
    subtitle: "Zero data retention",
    src: "/sites/wispr-flow/images/iso-v2.png",
  },
] as const;

export const CANTO_BENCHMARKS = [
  {
    tag: "CANTO-2 ACOUSTIC ENGINE",
    title: "Understands whispers, accents, and fast natural speech.",
    description:
      "Trained on real-world conversational cadences, domain jargon, and noisy rooms — so you never have to slow down or articulate like a radio announcer.",
    icon: "/sites/wispr-flow/images/ni-volume-high.svg",
  },
  {
    tag: "ZERO-LATENCY FORMATTING",
    title: "Edit intent, punctuation, and structure in one pass.",
    description:
      "Canto-2 distinguishes hesitations from real meaning, resolves mid-sentence corrections, and formats headings, bullets, or code identifiers automatically.",
    icon: "/sites/wispr-flow/images/ni-chart-line-up.svg",
  },
] as const;

export const TESTIMONIALS: TestimonialCard[] = [
  {
    id: "steven",
    variant: "person",
    bgColor: "#f0d7ff",
    textColor: "#1a1a1a",
    quote:
      "It has single-handedly doubled my productivity with the speed at which I can get thoughts out.",
    author: "Steven Bartlett",
    role: "Host, The Diary Of A CEO",
    avatar: "/sites/wispr-flow/images/steven-2.webp",
    metricLeft: { value: "90%", label: "faster writing" },
    metricRight: { value: "2 hrs", label: "saved daily" },
  },
  {
    id: "slashgear",
    variant: "press",
    bgColor: "#ffffeb",
    textColor: "#1a1a1a",
    quote:
      "The most accurate dictation tool I have ever tested — even when speaking quickly across technical terms.",
    author: "SlashGear",
    role: "Hands-on Review",
    badgeLogo: "/sites/wispr-flow/images/slash-gear.png",
  },
  {
    id: "alex",
    variant: "person",
    bgColor: "#ffa946",
    textColor: "#1a1a1a",
    quote:
      "Flow replaced 80% of my typing within a week. Emails, Slack threads, and memos happen at the speed of thought.",
    author: "Alex Lieberman",
    role: "Co-founder, Morning Brew",
    avatar: "/sites/wispr-flow/images/alex.webp",
  },
  {
    id: "elena",
    variant: "person",
    bgColor: "#35e095",
    textColor: "#1a1a1a",
    quote:
      "The context awareness in Slack vs. Google Docs feels uncanny. It reads like I spent ten minutes editing.",
    author: "Elena Verna",
    role: "Head of Growth, Lovable",
    avatar: "/sites/wispr-flow/images/elena.webp",
  },
  {
    id: "fastcompany",
    variant: "press",
    bgColor: "#e4e4d0",
    textColor: "#1a1a1a",
    quote:
      "Wispr Flow makes typing feel archival — turning casual spoken thoughts into crisp prose inside every desktop app.",
    author: "Fast Company",
    role: "AI Product Spotlight",
    badgeLogo: "/sites/wispr-flow/images/fast-compnay.png",
  },
  {
    id: "clay",
    variant: "case-study",
    bgColor: "#ff6c4c",
    textColor: "#ffffeb",
    quote:
      "Our GTM engineers and sales teams document accounts and ship workflows faster without touching the keyboard.",
    author: "Clay Team",
    role: "Enterprise Case Study",
    avatar: "/sites/wispr-flow/images/clay-bg.webp",
    badgeLogo: "/sites/wispr-flow/images/clay-dark.png",
    metricLeft: { value: "20%", label: "more calls booked" },
    metricRight: { value: "$3.08m", label: "annual savings" },
  },
  {
    id: "dave",
    variant: "person",
    bgColor: "#ffa946",
    textColor: "#1a1a1a",
    quote:
      "From quick iPhone voice notes between meetings to long product memos on Mac, Flow keeps up effortlessly.",
    author: "Dave Gilboa",
    role: "Co-founder & Co-CEO, Warby Parker",
    avatar: "/sites/wispr-flow/images/dave-gilboa.webp",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-flow",
    question: "What is Wispr Flow?",
    answer: [
      "Wispr Flow is voice-to-text AI that works across every application on Mac, Windows, iPhone, and Android.",
      "Unlike traditional dictation that transcribes every filler word literally, Flow edits as you speak, formats lists and paragraphs for the app you're using, and adapts to your personal vocabulary.",
    ],
  },
  {
    id: "how-different",
    question: "How is Flow different from built-in OS dictation?",
    answer: [
      "Built-in dictation stops when you pause, misses specialized names, and forces you to speak punctuation aloud.",
      "Flow understands natural speech cadence, resolves mid-sentence changes of mind, strips fillers like 'um' and 'uh', and pastes ready-to-send text cleanly in milliseconds.",
    ],
  },
  {
    id: "apps-supported",
    question: "Which apps does Flow work inside?",
    answer: [
      "Everywhere you have a cursor — Slack, Gmail, Superhuman, Cursor, VS Code, Notion, Linear, Figma, WhatsApp, iMessage, Google Docs, and every browser tab.",
    ],
  },
  {
    id: "privacy-data",
    question: "Is my voice audio stored or used to train public models?",
    answer: [
      "No. Flow supports Privacy Mode with zero data retention, and enterprise workspaces are SOC 2 Type II, ISO 27001, and HIPAA compliant.",
    ],
  },
  {
    id: "languages-faq",
    question: "How many languages does Flow support?",
    answer: [
      "Over 100 languages with automatic language detection — you can switch between English, Deutsch, Español, Japanese, French, Hindi, and more without flipping settings.",
    ],
  },
  {
    id: "custom-words",
    question: "Can Flow learn teammate names, acronyms, and code symbols?",
    answer: [
      "Yes. Any edit you make teaches Flow's personal dictionary automatically, and you can pre-load company jargon, teammates' names, or shared team dictionaries.",
    ],
  },
  {
    id: "offline-mode",
    question: "How fast is Flow on Mac, Windows, and mobile?",
    answer: [
      "Sub-second end-to-end streaming. Because Flow activates with a global hotkey or tap, most users average 200–220 WPM compared to 45 WPM typing.",
    ],
  },
  {
    id: "notetaker-faq",
    question: "What does Flow Notetaker include?",
    answer: [
      "Flow Notetaker captures meetings without adding an awkward guest bot to your call — generating speaker transcripts, structured recaps, and Ask AI follow-ups alongside your dictation history.",
    ],
  },
  {
    id: "pricing-free",
    question: "Is there a free plan?",
    answer: [
      "Yes! Flow Basic is free with 2,000 words per week on Mac, Windows, iOS, and Android, plus full custom dictionary and tone support.",
    ],
  },
  {
    id: "teams-billing",
    question: "How does Growth or Enterprise billing work for teams?",
    answer: [
      "Teams get centralized billing, shared custom dictionaries, shared snippets, SAML SSO, enforced Zero Data Retention, and dedicated onboarding support.",
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    tagBg: "#ff6c4c",
    tagColor: "#1a1a1a",
    monthlyPrice: "$0",
    annualPrice: "$0",
    priceSuffix: "/ month",
    tagline: "Everything you need to start speaking instead of typing.",
    ctaLabel: "Download free",
    ctaVariant: "dark",
    highlights: [
      "2,000 words per week across Mac, Windows, iOS & Android",
      "Auto filler removal & smart formatting",
      "Custom personal dictionary & snippets",
      "100+ languages auto-detected",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagBg: "#f0d7ff",
    tagColor: "#1a1a1a",
    monthlyPrice: "$15",
    annualPrice: "$12",
    priceSuffix: "/ user / mo",
    tagline: "Unlimited Flow across every device plus Notetaker & Command Mode.",
    ctaLabel: "Start 14-day Pro trial",
    ctaVariant: "lilac",
    highlights: [
      "Unlimited weekly words on all platforms",
      "Flow Notetaker (bot-free meeting capture)",
      "Command Mode for inline editing & rewriting",
      "Priority Canto-2 low-latency inference",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagBg: "#ffa946",
    tagColor: "#1a1a1a",
    monthlyPrice: "$24",
    annualPrice: "$19",
    priceSuffix: "/ seat / mo",
    tagline: "Shared vocabulary and unified billing for fast-moving teams.",
    ctaLabel: "Create team workspace",
    ctaVariant: "dark",
    highlights: [
      "Everything in Pro, unlimited seats",
      "Shared team dictionary & voice snippets",
      "Admin seat & usage analytics dashboard",
      "Centralized invoicing & priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagBg: "#7f1c34",
    tagColor: "#ffffeb",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    priceSuffix: "annual agreement",
    tagline: "Enforced zero data retention, SAML SSO, HIPAA & dedicated deployment.",
    ctaLabel: "Talk to sales",
    ctaVariant: "lilac",
    highlights: [
      "HIPAA BAA, SOC 2 Type II & ISO 27001",
      "Enforced Zero Data Retention org-wide",
      "SAML SSO & SCIM provisioning",
      "Dedicated Solutions Architect & SLA",
    ],
  },
];

export const PRICING_MATRIX: PricingMatrixRow[] = [
  {
    feature: "Weekly word allowance",
    free: "2,000 words",
    pro: "Unlimited",
    growth: "Unlimited",
    enterprise: "Unlimited",
  },
  {
    feature: "Platforms",
    free: "Mac, Win, iOS, Android",
    pro: "All platforms",
    growth: "All platforms",
    enterprise: "All + MDM",
  },
  {
    feature: "Flow Notetaker (bot-free)",
    free: "5 meetings",
    pro: "Unlimited",
    growth: "Unlimited",
    enterprise: "Unlimited",
  },
  {
    feature: "Shared team dictionary & snippets",
    free: "Personal only",
    pro: "Personal only",
    growth: "Included",
    enterprise: "Org-wide + API",
  },
  {
    feature: "Zero Data Retention & HIPAA BAA",
    free: "Privacy Mode",
    pro: "Privacy Mode",
    growth: "Org toggle",
    enterprise: "Enforced + BAA",
  },
];

export const LAB_ARTICLES: LabArticle[] = [
  {
    id: "canto-2",
    category: "Model",
    title: "Introducing Canto-2: Conversational Speech Recognition at 220 WPM",
    summary:
      "How our end-to-end audio-to-prose architecture resolves self-corrections, whispered queries, and technical vocabulary under 300ms.",
    date: "May 2026",
    readTime: "7 min read",
  },
  {
    id: "context-formatting",
    category: "Research",
    title: "Why Prosody Matters More Than Punctuation Commands",
    summary:
      "Measuring how micro-pauses and vocal pitch contours predict list structure, paragraph breaks, and email tone without spoken tags.",
    date: "April 2026",
    readTime: "6 min read",
  },
  {
    id: "bot-free-notes",
    category: "Product",
    title: "Building a Bot-Free Meeting Notetaker Across System Audio",
    summary:
      "Designing local system-audio capture and real-time diarization for Mac and Windows without inviting virtual guests to every call.",
    date: "March 2026",
    readTime: "5 min read",
  },
];

export const NAV_ITEMS: Array<{ id: WisprTabId; label: string }> = [
  { id: "business", label: "Business" },
  { id: "pricing", label: "Pricing" },
  { id: "lab", label: "Lab" },
];

export const FOOTER_COLUMNS = [
  {
    heading: "GET STARTED",
    links: [
      { label: "Download for Mac", tab: "dictation" as WisprTabId },
      { label: "Download for Windows", tab: "dictation" as WisprTabId },
      { label: "Flow for iPhone", tab: "dictation" as WisprTabId },
      { label: "Flow for Android", tab: "dictation" as WisprTabId },
    ],
  },
  {
    heading: "PROFESSIONALS",
    links: [
      { label: "Founders & Executives", tab: "business" as WisprTabId },
      { label: "Engineers & Product", tab: "business" as WisprTabId },
      { label: "Sales & GTM Teams", tab: "business" as WisprTabId },
      { label: "Healthcare & Legal", tab: "business" as WisprTabId },
    ],
  },
  {
    heading: "RESOURCES",
    links: [
      { label: "Flow Notetaker", tab: "notetaker" as WisprTabId },
      { label: "Pricing Plans", tab: "pricing" as WisprTabId },
      { label: "Canto-2 AI Lab", tab: "lab" as WisprTabId },
      { label: "Help Center", tab: "dictation" as WisprTabId },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "Wispr Flow for Business", tab: "business" as WisprTabId },
      { label: "Research Lab", tab: "lab" as WisprTabId },
      { label: "Security & SOC 2", tab: "business" as WisprTabId },
      { label: "Privacy Architecture", tab: "dictation" as WisprTabId },
    ],
  },
] as const;
