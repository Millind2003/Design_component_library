import type {
  AiToolCard,
  CaseStudyData,
  PrincipleItem,
  RitikPageId,
  ScreenItem,
  StripTile,
  WorkProject,
} from "./types";

export const RESUME_URL =
  "https://drive.google.com/file/d/1X3BWZXvDm4CfLTTUdwY8uTowCMCM7pNG/view?usp=drive_link";

export const CONTACT_MAILTO =
  "mailto:ritikbrn1@gmail.com?subject=Interested%20in%20working%20together&body=Hi%20Ritik%2C%0A%0AI%20saw%20your%20work%20and%20would%20love%20to%20explore%20working%20together%20-%20either%20for%20a%20role%20or%20a%20project.%0A%0ALooking%20forward%20to%20hearing%20from%20you.%0A%0ABest%2C%0A%5BYour%20name%5D";

export const LINKEDIN_URL = "https://www.linkedin.com/in/ritik-goyal8/";
export const X_URL = "https://x.com/ritikgoyal_";

export const PHOTON_STRIP: StripTile[] = [
  {
    src: "/sites/ritik/images/pp-strip-logo.webp",
    alt: "Photon Pulse brand mark",
    width: 1000,
    height: 1000,
  },
  {
    src: "/sites/ritik/images/pp-strip-metric.webp",
    alt: "Photon Pulse business impact metric",
    width: 1200,
    height: 1000,
  },
  {
    src: "/sites/ritik/images/pp-strip-screen.webp",
    alt: "Photon Pulse application screen",
    width: 1500,
    height: 1000,
  },
  {
    src: "/sites/ritik/images/pp-strip-ai.webp",
    alt: "Photon Pulse AI idea score screen",
    width: 1500,
    height: 1000,
  },
  {
    src: "/sites/ritik/images/pp-strip-map.webp",
    alt: "Photon Pulse patent world map",
    width: 1500,
    height: 1000,
  },
];

export const SANA_STRIP: StripTile[] = [
  {
    src: "/sites/ritik/images/sana-strip-logo.webp",
    alt: "Sana brand mark",
    width: 1000,
    height: 1000,
  },
  {
    src: "/sites/ritik/images/sana-strip-metric.webp",
    alt: "Sana ecosystem metrics",
    width: 1200,
    height: 1000,
  },
  {
    src: "/sites/ritik/images/sana-strip-screen.webp",
    alt: "Sana interface overview",
    width: 1500,
    height: 1000,
  },
  {
    src: "/sites/ritik/images/sana-strip-shots.webp",
    alt: "Sana product screens collage",
    width: 1500,
    height: 1000,
  },
];

export const HOW_I_WORK_PRINCIPLES: PrincipleItem[] = [
  {
    title: "I figure things out fast, from zero.",
    body: [
      { text: "Every product I've designed was in", key: false },
      { text: "an industry I was completely new to:", key: true },
      { text: "patent law", key: true, page: "photon-pulse" },
      { text: ",", key: true, glue: true },
      { text: "venture operations", key: true, page: "sana" },
      { text: ",", key: true, glue: true },
      { text: "manufacturing", key: true, page: "shaping-3d" },
      {
        text: ". Each time, I",
        key: false,
        glue: true,
      },
      {
        text: "learned the domain, understood its complexities, and designed for how it really works.",
        key: true,
      },
    ],
  },
  {
    title: "I take big bets and I land them.",
    body: [
      { text: "I", key: false },
      { text: "won my first product", key: true },
      { text: "with an offer:", key: false },
      { text: "if I can't deliver, don't pay me.", key: true },
      {
        text: "That's how I convinced my founder to hand me a client project instead of outsourcing it. In just",
        key: false,
      },
      { text: "ten weeks,", key: true },
      { text: "I", key: false },
      { text: "proved him right,", key: true },
      { text: "and the product", key: false },
      { text: "cut the client's operating costs by 40%", key: true },
      { text: ".", key: true, glue: true },
    ],
  },
  {
    title: "I read users before I design for them.",
    body: [
      { text: "Good design comes from", key: false },
      { text: "understanding how people behave and feel", key: true },
      { text: "while using a product. On one product, users", key: false },
      { text: "spent hours on work that earned a quality score,", key: true },
      { text: "and", key: false },
      { text: "one wrong edit could cost them both.", key: true },
      { text: "So I pushed for", key: false },
      {
        text: "every AI draft to be its own separate copy",
        key: true,
        page: "photon-pulse",
        hash: "drafts",
      },
      { text: ":", key: true, glue: true },
      {
        text: "the original stays safe, so people experiment freely.",
        key: true,
      },
    ],
  },
  {
    title: "I make hard things look easy.",
    body: [
      { text: "This", key: false },
      { text: "applies to my work,", key: true },
      { text: "and to", key: false },
      { text: "working with me.", key: true },
      { text: "Instead of a folder of screens, my", key: false },
      { text: "team gets a working prototype they can click through,", key: true },
      { text: "every screen and state in it, so they", key: false },
      {
        text: "understand the product by using it",
        key: true,
        page: "sana",
        hash: "state-maps",
      },
      { text: ".", key: false, glue: true },
      { text: "Copy reviews for our websites", key: false },
      { text: "used to wait on me", key: true },
      { text: "for every small change. So I", key: false },
      { text: "built a tool", key: true, page: "copy-agent" },
      { text: "where", key: false },
      {
        text: "anyone can double-click any text on the site, edit, and see the changes live right there.",
        key: true,
      },
    ],
  },
  {
    title: "I remove the bottleneck, even when it's me.",
    body: [
      { text: "Every team has one", key: false },
      { text: "point where work piles up", key: true },
      { text: "and waits. I", key: false },
      { text: "find that point and design it away,", key: true },
      { text: "whether it's a person, a process, or a tool. On one product, clients", key: false },
      { text: "waited days for an expert to answer routine questions.", key: true },
      { text: "Now", key: false },
      { text: "the product answers", key: true, page: "photon-pulse", hash: "idea-score" },
      { text: ",", key: true, glue: true },
      { text: "and the expert only handles what actually needs them. I do it to myself too: my", key: false },
      { text: "team needed me for every deck,", key: true },
      { text: "so I", key: false },
      { text: "built a tool", key: true, page: "deck-skill" },
      { text: "that makes decks without me.", key: true },
    ],
  },
];

export const AI_TOOLS: AiToolCard[] = [
  {
    id: "map-rig",
    tag: "AI tool",
    title: "The map rig",
    description:
      "The map was too complex to describe in words, so I built controls to shape it directly.",
    image: "/sites/ritik/images/tool-map-rig.jpg",
    alt: "Map rig: live isometric sliders wired to the India map.",
  },
  {
    id: "copy-agent",
    tag: "AI agent",
    title: "The copy agent",
    description: "Nobody waits on me for a copy change anymore.",
    image: "/sites/ritik/images/tool-copy-agent.jpg",
    alt: "Copy agent: inline double-click copy editor running directly over website.",
  },
  {
    id: "deck-skill",
    tag: "Skill",
    title: "The deck skill",
    description: "My team makes on-brand decks now without pulling me in.",
    image: "/sites/ritik/images/tool-deck-skill.jpg",
    alt: "Deck skill: automated slide generation workflow.",
  },
  {
    id: "consistency-guard",
    tag: "AI agent",
    title: "The consistency guard",
    description:
      "The design details I used to catch by hand, caught automatically before anything ships.",
    image: "/sites/ritik/images/tool-consistency-guard.jpg",
    alt: "Consistency guard: design QA reviewer checking UI alignment.",
  },
];

export const SCREENS_GALLERY: ScreenItem[] = [
  {
    src: "/sites/ritik/images/screens/screen-sf-home.webp",
    alt: "Shifu Foundation homepage: the next founder is from Siwan, beside a map of India with founder portraits.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sana-meetings.webp",
    alt: "Sana meetings: a week of meetings beside one meeting open with its agenda and comments.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sf-fellowship.webp",
    alt: "Shifu Foundation: the six pillars of the Shifu Fellowship, from funding to network.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sf-donation.webp",
    alt: "Shifu Foundation: where a donation goes, supporting 100 fellows in a named district.",
  },
  {
    src: "/sites/ritik/images/screens/screen-den-events.webp",
    alt: "Shifu Den events page, listing past and upcoming community events at the office.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sana-standup.webp",
    alt: "Sana meetings: the daily standup with its agenda and next steps table.",
  },
  {
    src: "/sites/ritik/images/screens/screen-deck-media.webp",
    alt: "A deck spread: traditional law firm reframed as an AI-first legal tech company, beside the media and documentary work.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sf-yatra.webp",
    alt: "Shifu Foundation: the Bharat SaaS Yatra, 12,000 kilometers of founder stories, with its photo strip.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sana-wins.webp",
    alt: "Sana wins: weekly cards from across the team, with reactions.",
  },
  {
    src: "/sites/ritik/images/screens/screen-den-tour.webp",
    alt: "Shifu Den virtual tour: the Valley informal meeting area, with the floor and room picker alongside.",
  },
  {
    src: "/sites/ritik/images/screens/screen-pl-idea-detail.webp",
    alt: "Photon Legal: a submitted disclosure with its status, summary, inventors and the AI-scored background.",
  },
  {
    src: "/sites/ritik/images/screens/screen-pl-ideas.webp",
    alt: "Photon Legal ideas repository: submissions with client, status and dates.",
  },
  {
    src: "/sites/ritik/images/screens/screen-deck-arr.webp",
    alt: "A deck spread: the path from $100K to $10M ARR, four US patents in twelve months, and the Tier 2+ district thesis.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sana-pipeline.webp",
    alt: "Sana pipeline: a filterable people database with roles, companies and designations.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sv-way.webp",
    alt: "Shifu Ventures: the hands-on studio model set against a traditional accelerator.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sana-goal-wizard.webp",
    alt: "Sana: the yearly goal review wizard, cascading goals across the team.",
  },
  {
    src: "/sites/ritik/images/screens/screen-novo-kiosks.webp",
    alt: "Three Novo Cinemas kiosk screens: the welcome screen, the film grid and the seat map.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sf-ecosystem.webp",
    alt: "Shifu Foundation ecosystem map of India, filtered to activities, with startup exhibitions listed beside it.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sana-task.webp",
    alt: "Sana task detail: subtasks, comments and reactions on one piece of work.",
  },
  {
    src: "/sites/ritik/images/screens/screen-pl-drafts.webp",
    alt: "Photon Legal: a disclosure with its drafts, each scored and tracked to completion.",
  },
  {
    src: "/sites/ritik/images/screens/screen-pl-ideas-dark.webp",
    alt: "Photon Legal ideas repository in its dark theme, with statuses per client.",
  },
  {
    src: "/sites/ritik/images/screens/screen-youngun-profile.webp",
    alt: "Youngun onboarding: completing a profile before entering the content platform.",
  },
  {
    src: "/sites/ritik/images/screens/screen-pl-dashboard.webp",
    alt: "Photon Legal dashboard: portfolio totals, a patent world map and top clients.",
  },
  {
    src: "/sites/ritik/images/screens/screen-pl-workspace.webp",
    alt: "Photon Legal workspace settings: profile, invite links and workspace members.",
  },
  {
    src: "/sites/ritik/images/screens/screen-sv-cobuild.webp",
    alt: "Shifu Ventures: how the studio co-builds with portfolio companies, showing a website before and after.",
  },
];

export const ALL_WORK_PROJECTS: WorkProject[] = [
  {
    id: "photon-pulse",
    categoryLabel: "Product design",
    filterKey: "product-design",
    title: "Photon Pulse",
    year: "2025",
    summary:
      "Designed a product that turned a traditional law firm into an AI-Native IP Tech company.",
    thumbnail: "/sites/ritik/images/thumb-photon-pulse.jpg",
    thumbnailAlt: "Photon Pulse cover",
    cursorLabel: "View case study",
  },
  {
    id: "sana",
    categoryLabel: "Product design",
    filterKey: "product-design",
    title: "Sana",
    year: "2026",
    summary:
      "Designed the product a venture studio and its portfolio companies run on.",
    thumbnail: "/sites/ritik/images/thumb-sana.jpg",
    thumbnailAlt: "Sana cover",
    cursorLabel: "View case study",
  },
  {
    id: "shifu-ventures-site",
    categoryLabel: "Website design",
    filterKey: "website-design",
    title: "Shifu Ventures",
    year: "2025-26",
    summary:
      "Took the venture studio's website in-house. Redesigned it entirely with AI.",
    thumbnail: "/sites/ritik/images/thumb-shifu-ventures-site.jpg",
    thumbnailAlt: "Shifu Ventures website",
    cursorLabel: "View project",
  },
  {
    id: "shifu-foundation-site",
    categoryLabel: "Website design",
    filterKey: "website-design",
    title: "Shifu Foundation",
    year: "2025-26",
    summary:
      "Vibe-coded a website for a nonprofit that works for India's next generation of entrepreneurs.",
    thumbnail: "/sites/ritik/images/thumb-shifu-foundation-site.jpg",
    thumbnailAlt: "Shifu Foundation website",
    cursorLabel: "View project",
  },
  {
    id: "shaping-3d",
    categoryLabel: "Product design",
    filterKey: "product-design",
    title: "Shaping 3D",
    year: "2023",
    summary:
      "Designed software to run industrial 3D printers from anywhere.",
    thumbnail: "/sites/ritik/images/thumb-shaping-3d.jpg",
    thumbnailAlt: "Shaping 3D software",
    cursorLabel: "View project",
  },
  {
    id: "novo-cinemas",
    categoryLabel: "Kiosk design",
    filterKey: "others",
    title: "Novo Cinemas",
    year: "2024",
    summary: "Designed a kiosk experience in English and Arabic.",
    thumbnail: "/sites/ritik/images/thumb-novo-cinemas.jpg",
    thumbnailAlt: "Novo Cinemas kiosk",
    cursorLabel: "View project",
  },
  {
    id: "pitch-decks",
    categoryLabel: "Deck design",
    filterKey: "others",
    title: "Pitch decks",
    year: "2025-26",
    summary:
      "Designed multiple decks, one behind ~$500K raised and one that won a spot from 450 applicants.",
    thumbnail: "/sites/ritik/images/thumb-pitch-decks.jpg",
    thumbnailAlt: "Pitch decks spread",
    cursorLabel: "View project",
  },
  {
    id: "shifu-den",
    categoryLabel: "Website design",
    filterKey: "website-design",
    title: "Shifu Den",
    year: "2025-26",
    summary:
      "Vibe-coded a website for our office where anyone can book the space.",
    thumbnail: "/sites/ritik/images/thumb-shifu-den.jpg",
    thumbnailAlt: "Shifu Den website",
    cursorLabel: "View project",
  },
  {
    id: "youngun",
    categoryLabel: "Product design",
    filterKey: "product-design",
    title: "Youngun",
    year: "2024",
    summary:
      "Designed a product that manages an ad agency's creative content efficiently.",
    thumbnail: "/sites/ritik/images/thumb-youngun.jpg",
    thumbnailAlt: "Youngun content platform",
    cursorLabel: "View project",
  },
  {
    id: "shifu-office-and-brand",
    categoryLabel: "Office design",
    filterKey: "others",
    title: "Shifu office and brand",
    year: "2025-26",
    summary:
      "Worked on the studio's branding and designed our office as a walk-through pitch.",
    thumbnail: "/sites/ritik/images/thumb-office-and-brand.jpg",
    thumbnailAlt: "Shifu office and brand",
    cursorLabel: "View project",
  },
];

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  "photon-pulse": {
    id: "photon-pulse",
    title: "Photon Pulse",
    category: "Product design",
    year: "2025",
    subtitle:
      "Designed a product that turned a traditional law firm into an AI-Native IP Tech company.",
    backTarget: "work",
    backLabel: "Back to work",
    confidentialNote:
      "A note before you start. Patent work is confidential, so none of the client information in these recordings is real. Every name, company and record you see is a stand-in. The screens themselves are the shipped product, working exactly as it does.",
    meta: [
      { label: "Role", lines: ["Product Designer,", "0-1"] },
      { label: "Team", lines: ["One PD, Two Devs,", "One AI engineer"] },
      { label: "Timeline", lines: ["~2.5 months"] },
      { label: "Company", lines: ["Photon Legal"] },
    ],
    metrics: [
      {
        value: "$10K → $100K",
        caption: "avg ACV jumped, unlocking enterprise-size global customers!",
      },
      {
        value: "$1M",
        caption: "the biggest client the product helped close",
      },
      {
        value: "1,000+",
        caption: "patents managed across 20+ clients",
      },
    ],
    sections: [
      {
        id: "context",
        title: "The context",
        introParagraphs: [
          [
            { text: "Patents are company value", key: true },
            { text: ". A strong portfolio ", key: false, glue: true },
            {
              text: "raises valuation, protects products, and signals seriousness to investors",
              key: true,
            },
            { text: ", which is why ", key: false, glue: true },
            { text: "companies encourage their employees", key: true },
            { text: " to file more of them.", key: false },
          ],
          [
            { text: "Photon Legal", key: true },
            { text: " is the firm those companies hire to ", key: false },
            { text: "get patents granted.", key: true },
          ],
          [
            {
              text: "Getting a patent filed takes three people, in this order:",
              key: true,
            },
          ],
        ],
        numberedSteps: [
          {
            num: "01",
            title: "Inventor.",
            paragraphs: [
              [
                { text: "Has the idea", key: true },
                { text: ", inside the client company.", key: false, glue: true },
              ],
            ],
          },
          {
            num: "02",
            title: "In-house counsel (IHC).",
            paragraphs: [
              [
                { text: "The client's own legal team", key: true },
                {
                  text: ". Judges whether the idea fits the business.",
                  key: false,
                  glue: true,
                },
              ],
            ],
          },
          {
            num: "03",
            title: "Outside counsel (OC).",
            paragraphs: [
              [
                { text: "Photon Legal", key: true },
                { text: ". Takes it through filing and grant.", key: false, glue: true },
              ],
            ],
          },
        ],
        media: [
          {
            kind: "video",
            video: {
              src: "/sites/ritik/videos/pp-loop-before-hq.mp4",
              poster: "/sites/ritik/videos/pp-loop-before-hq-poster.webp",
              width: 1280,
              height: 720,
            },
          },
        ],
        subBlocks: [
          {
            eyebrow: "At its core, the business faced three problems",
            paragraphs: [],
          },
          {
            eyebrow: "01 — Dependency between the roles",
            paragraphs: [
              [
                { text: "Ideas", key: true },
                {
                  text: " went from the inventor to in-house counsel to Photon and back again, on email or Slack, ",
                  key: false,
                },
                {
                  text: "stalling at each stop until someone had time.",
                  key: true,
                },
                { text: " Photon gets paid when patents get filed, so ", key: false },
                {
                  text: "ideas sitting still meant business sitting still.",
                  key: true,
                },
              ],
            ],
          },
          {
            eyebrow: "02 — Submitting an idea was painful",
            paragraphs: [
              [
                { text: "Inventors ", key: false },
                {
                  text: "filled long forms with no clear incentive",
                  key: true,
                },
                { text: ", so they filed less, and ", key: false, glue: true },
                { text: "fewer filings", key: true },
                {
                  text: " meant less value for clients and ",
                  key: false,
                },
                { text: "less business for Photon.", key: true },
              ],
            ],
          },
          {
            eyebrow: "03 — No visibility, top to bottom",
            paragraphs: [
              [
                { text: "All the ", key: false },
                { text: "data lived in Excel sheets", key: true },
                {
                  text: ", so checking a patent's status, a client's next steps, or the state of the whole business all meant hunting through it or ",
                  key: false,
                  glue: true,
                },
                { text: "asking whoever managed it.", key: true },
              ],
            ],
          },
        ],
      },
      {
        id: "understanding",
        title: "Understanding the business",
        numberedSteps: [
          {
            num: "01",
            title: "Talked to the Photon team",
            paragraphs: [
              [
                {
                  text: "How work flows inside the firm, how they deal with clients and inventors, and what counts as a win for the business.",
                  key: true,
                },
              ],
            ],
          },
          {
            num: "02",
            title: "Researched the industry",
            paragraphs: [
              [
                {
                  text: "Why companies file patents at all, what a granted one is worth to them, and who else was already selling into this market.",
                  key: true,
                },
              ],
            ],
          },
          {
            num: "03",
            title: "Mapped where an idea breaks",
            paragraphs: [
              [
                {
                  text: "Sketched how an idea travels across the three roles today, then ranked each broken step by what fixing it would do for the business.",
                  key: true,
                },
              ],
            ],
          },
        ],
      },
      {
        id: "approach",
        title: "Working it out",
        introParagraphs: [
          [
            { text: "Then I ", key: false },
            { text: "started sketching the flows", key: true },
            {
              text: ". The communication between the three roles took the most work: who sees what, who waits for whom, and what each role can do at each step.",
              key: false,
              glue: true,
            },
          ],
          [
            { text: "The product engineer and I ", key: false },
            { text: "drew every state", key: true },
            {
              text: " of that communication on a whiteboard. It took plenty of sessions and brainstorming to ",
              key: false,
            },
            { text: "work through every case", key: true },
            { text: ".", key: false, glue: true },
          ],
          [
            { text: "Then I ", key: false },
            { text: "wireframed the solutions", key: true },
            {
              text: " and walked them through with Photon's team, so we ",
              key: false,
            },
            {
              text: "agreed on what each one had to do for the business",
              key: true,
            },
            { text: ".", key: false, glue: true },
          ],
        ],
        media: [
          {
            kind: "image",
            image: {
              src: "/sites/ritik/images/photon-pulse-03.webp",
              alt: "Photon Pulse whiteboard flows and state diagram",
              width: 1600,
              height: 1000,
            },
          },
          {
            kind: "video",
            video: {
              src: "/sites/ritik/videos/pp-wireframes-hq.mp4",
              poster: "/sites/ritik/videos/pp-wireframes-hq-poster.webp",
              width: 1920,
              height: 1080,
            },
          },
        ],
      },
      {
        id: "product",
        title: "Introducing Photon Pulse",
        introParagraphs: [
          [
            { text: "Photon Pulse is an ", key: false },
            { text: "AI-native patent management platform", key: true },
            {
              text: " for everyone involved in getting a patent filed. In daily use by inventors, in-house counsel, and the firm.",
              key: false,
            },
          ],
          [
            { text: "The product itself became the ", key: false },
            { text: "firm's strongest sales asset", key: true },
            { text: ".", key: false, glue: true },
          ],
        ],
        media: [
          {
            kind: "video",
            video: {
              src: "/sites/ritik/videos/photon-pulse-hq.mp4",
              poster: "/sites/ritik/videos/photon-pulse-hq-poster.webp",
              width: 1920,
              height: 1080,
              replay: true,
            },
          },
        ],
      },
      {
        id: "solutions",
        title: "The solutions",
        numberedSteps: [
          {
            num: "01",
            title: "Designing how an idea gets submitted",
            paragraphs: [
              [
                {
                  text: "Problem: Filing started with a long form full of generic questions. Writing patents is not an inventor's job, so they had nothing to aim at.",
                  key: false,
                },
              ],
              [
                { text: "Challenge: The proposal was a ", key: false },
                { text: "voice-first intake", key: true },
                { text: " (", key: false },
                {
                  text: "inventor speaks the whole idea, AI scores the recording",
                  key: true,
                },
                {
                  text: "). But inventors didn't know what to say to evaluate patentability — voice alone made that worse.",
                  key: false,
                  glue: true,
                },
              ],
              [
                {
                  text: "Solution: I asked patent scientists what they need to start — 10 specific questions across 5 categories. Now inventors have ",
                  key: false,
                },
                { text: "three ways to give inputs", key: true },
                {
                  text: ": Type manually, Speak inside a single question, or Upload messy docs so AI extracts structured answers.",
                  key: false,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-form-breakdown-v2-hq.mp4",
                  poster: "/sites/ritik/videos/pp-form-breakdown-v2-hq-poster.webp",
                  width: 1280,
                  height: 720,
                },
              },
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-submit-ways-hq.mp4",
                  poster: "/sites/ritik/videos/pp-submit-ways-hq-poster.webp",
                  width: 1920,
                  height: 1080,
                },
              },
            ],
          },
          {
            num: "02",
            title: "Putting the AI at the point of entry",
            paragraphs: [
              [
                {
                  text: "Most products add AI at the end to tidy up work that is already done. Here it works at the front, so everything after starts with quality information.",
                  key: false,
                },
              ],
              [
                {
                  text: "On submit, an agent runs the prior-art search across the firm's sources and comes back in minutes with a score and sourced report — and prospect Excel sheets map into one clean schema during onboarding.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-idea-score-hq.mp4",
                  poster: "/sites/ritik/videos/pp-idea-score-hq-poster.webp",
                  width: 1920,
                  height: 1080,
                },
              },
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-idea-report-hq.mp4",
                  poster: "/sites/ritik/videos/pp-idea-report-hq-poster.webp",
                  width: 1920,
                  height: 1080,
                },
              },
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-onboarding-hq.mp4",
                  poster: "/sites/ritik/videos/pp-onboarding-hq-poster.webp",
                  width: 1920,
                  height: 1080,
                },
              },
            ],
          },
          {
            num: "03",
            title: "Why an extra click was worth keeping",
            paragraphs: [
              [
                { text: "I designed an idea to hold ", key: false },
                { text: "multiple drafts", key: true },
                {
                  text: ", each scored on its own. Pushing back on single-draft simplification protected experimentation — an inventor sitting on an 8/10 won't risk overwriting it.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-multiple-drafts-hq.mp4",
                  poster: "/sites/ritik/videos/pp-multiple-drafts-hq-poster.webp",
                  width: 1920,
                  height: 1080,
                },
              },
            ],
          },
          {
            num: "04",
            title: "Designing for control & existing behavior",
            paragraphs: [
              [
                { text: "Everything an inventor sends ", key: false },
                { text: "goes to in-house counsel first", key: true },
                {
                  text: " — nothing reaches outside counsel unapproved. Meanwhile, tables and lists feel familiar on purpose so veterans with thirty years in spreadsheets adopt it on day one.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-familiar-hq.mp4",
                  poster: "/sites/ritik/videos/pp-familiar-hq-poster.webp",
                  width: 1920,
                  height: 1080,
                },
              },
            ],
          },
          {
            num: "05",
            title: "Visibility at every level",
            paragraphs: [
              [
                { text: "The product gives both a ", key: false },
                { text: "bird's eye view", key: true },
                { text: " and an ", key: false },
                { text: "ant's eye view", key: true },
                {
                  text: ": lawyers see urgent deadlines first, while founders track year performance, top clients, and inventor velocity.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-visibility-hq.mp4",
                  poster: "/sites/ritik/videos/pp-visibility-hq-poster.webp",
                  width: 1920,
                  height: 1080,
                },
              },
            ],
          },
        ],
      },
      {
        id: "moments",
        title: "Two key moments",
        numberedSteps: [
          {
            num: "01",
            title: "Showing prospects their own portfolio",
            paragraphs: [
              [
                {
                  text: "Add a prospect as a potential client and feed in their public patent data. Photon walks into every pitch with a working product already populated with the buyer's portfolio.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-prospect-flow-hq.mp4",
                  poster: "/sites/ritik/videos/pp-prospect-flow-hq-poster.webp",
                  width: 1280,
                  height: 720,
                },
              },
            ],
          },
          {
            num: "02",
            title: "The revamp in a week",
            paragraphs: [
              [
                {
                  text: "Once Photon started pitching $1M enterprise contracts, I redesigned the entire UI in ~1 week using AI, verifying WCAG 2.1 AA contrast across every surface while keeping the style guide lean.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/pp-design-system-hq.mp4",
                  poster: "/sites/ritik/videos/pp-design-system-hq-poster.webp",
                  width: 1920,
                  height: 1080,
                  caption: "Amit Koshal is the co-founder and CEO of Photon Legal.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "change",
        title: "What I'd change now",
        numberedSteps: [
          {
            num: "01",
            title: "Talk to the inventors sooner.",
            paragraphs: [
              [
                {
                  text: "Sitting with inventors earlier would have shaped the structured intake question flow before debating voice-first exploration.",
                  key: false,
                },
              ],
            ],
          },
          {
            num: "02",
            title: "Set the style rules on day one.",
            paragraphs: [
              [
                {
                  text: "Establishing basic hierarchy and contrast rules earlier would have eliminated mid-project cleanup.",
                  key: false,
                },
              ],
            ],
          },
          {
            num: "03",
            title: "Keep the work I designed.",
            paragraphs: [
              [
                {
                  text: "Handing off a fast-moving product without writing down the intent created avoidable rework.",
                  key: false,
                },
              ],
            ],
          },
        ],
      },
      {
        id: "credits",
        title: "Credits",
        introParagraphs: [
          [
            { text: "Amit and the Photon Legal team", key: true },
            {
              text: " gave the access, feedback, and trust that made the product real.",
              key: false,
            },
          ],
          [
            { text: "Sri and Prateek at Shifu Ventures", key: true },
            {
              text: " trusted me with the project and the decisions, and gave me the resources and guidance to see it through.",
              key: false,
            },
          ],
        ],
      },
    ],
    prev: { id: "shifu-office-and-brand", label: "Shifu office and brand" },
    next: { id: "sana", label: "Sana" },
  },

  sana: {
    id: "sana",
    title: "Sana",
    category: "Product design",
    year: "2026",
    subtitle:
      "Designed the product a venture studio and its portfolio companies run on.",
    backTarget: "work",
    backLabel: "Back to work",
    meta: [
      { label: "Role", lines: ["Product designer,", "0-1"] },
      { label: "Team", lines: ["One PD, One PE,", "One Dev"] },
      { label: "Timeline", lines: ["About 3 months to", "a stable first version"] },
      { label: "Company", lines: ["Shifu Ventures"] },
    ],
    metrics: [
      {
        value: "~7 companies",
        caption: "run daily on it, 3 weeks from first release to daily use",
      },
      {
        value: "Asana + Attio",
        caption: "both subscriptions canceled, studio moved onto Sana",
      },
      {
        value: "6 modules",
        caption: "all live within three months, built by a team of 3.",
      },
    ],
    sections: [
      {
        id: "context",
        title: "The context",
        introParagraphs: [
          [
            { text: "Shifu Ventures", key: true },
            { text: " is a venture studio that ", key: false },
            {
              text: "helps its portfolio companies grow their revenue and co-executes",
              key: true,
            },
            {
              text: " across finance, marketing, product, sales, and GTM. Lean teams split their week across several companies at once.",
              key: false,
            },
          ],
        ],
        numberedSteps: [
          {
            num: "01",
            title: 'Seeing "how a company is doing" was a mess.',
            paragraphs: [
              [
                {
                  text: "Goals sat in Notion or scattered sheets — visibility meant asking people for manual status reports.",
                  key: true,
                },
              ],
            ],
          },
          {
            num: "02",
            title: "Tasks lived in notebooks and chat.",
            paragraphs: [
              [
                {
                  text: "Slack tasks disappeared within the hour, making cross-company workload planning nearly impossible.",
                  key: true,
                },
              ],
            ],
          },
          {
            num: "03",
            title: "Simple work needed several products at once.",
            paragraphs: [
              [
                {
                  text: "Meetings, agendas, tasks, and alerts lived in four separate apps, so teams dropped heavy tools and went back to notebooks.",
                  key: true,
                },
              ],
            ],
          },
        ],
        media: [
          {
            kind: "video",
            video: {
              src: "/sites/ritik/videos/sana-many-products.mp4",
              poster: "/sites/ritik/videos/sana-many-products-poster.webp",
              width: 1280,
              height: 720,
            },
          },
        ],
      },
      {
        id: "job",
        title: "The job",
        numberedSteps: [
          {
            num: "01",
            title: "Speed.",
            paragraphs: [
              [
                {
                  text: "Shipped something usable every week and got the studio working inside it from week three.",
                  key: true,
                },
              ],
            ],
          },
          {
            num: "02",
            title: "Adoption.",
            paragraphs: [
              [
                {
                  text: "Teams dropped tools before because every log felt like extra steps — Sana had to sit where conversations naturally happen.",
                  key: true,
                },
              ],
            ],
          },
          {
            num: "03",
            title: "A small team.",
            paragraphs: [
              [
                {
                  text: "Me, a product engineer, and a developer building six interconnected modules in three months.",
                  key: false,
                },
              ],
            ],
          },
        ],
      },
      {
        id: "product",
        title: "Introducing Sana",
        introParagraphs: [
          [
            {
              text: "One ecosystem connecting Tasks, Goals, Meetings, Pipeline, Inbox, and Wins across Shifu Ventures and every portfolio startup.",
              key: true,
            },
          ],
        ],
        media: [
          {
            kind: "video",
            video: {
              src: "/sites/ritik/videos/sana.mp4",
              poster: "/sites/ritik/videos/sana-poster.webp",
              width: 1280,
              height: 720,
              replay: true,
            },
          },
          {
            kind: "video",
            video: {
              src: "/sites/ritik/videos/sana-overall.mp4",
              poster: "/sites/ritik/videos/sana-overall-poster.webp",
              width: 960,
              height: 540,
            },
          },
        ],
      },
      {
        id: "state-maps",
        title: "Designing in code",
        introParagraphs: [
          [
            {
              text: "Every screen in Sana was designed straight into the codebase, raising frontend PRs directly alongside engineering.",
              key: true,
            },
          ],
        ],
        numberedSteps: [
          {
            num: "01",
            title: "Mapping every state before the handoff",
            paragraphs: [
              [
                {
                  text: "I built every empty, dense, scrolling, and error state as clickable live pages — leaving zero guesswork at handoff.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/sana-multiple-states.mp4",
                  poster: "/sites/ritik/videos/sana-multiple-states-poster.webp",
                  width: 1280,
                  height: 720,
                },
              },
            ],
          },
          {
            num: "02",
            title: "Thinking before Building — Unified Inbox Spec",
            paragraphs: [
              [
                {
                  text: "Structured notification anatomy first, enumerated every possible trigger with AI, then trimmed noise with engineering — shipping Inbox end-to-end in 2 days.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/sana-inbox-spec.mp4",
                  poster: "/sites/ritik/videos/sana-inbox-spec-poster.webp",
                  width: 960,
                  height: 540,
                },
              },
            ],
          },
          {
            num: "03",
            title: "Fencing AI into a lightweight design repo",
            paragraphs: [
              [
                {
                  text: "Forked production into a design-safe repo with mock data and write hooks so UI exploration stayed fast without database breakage.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/sana-fencing-ai.mp4",
                  poster: "/sites/ritik/videos/sana-fencing-ai-poster.webp",
                  width: 960,
                  height: 540,
                },
              },
            ],
          },
        ],
      },
      {
        id: "decisions",
        title: "Design decisions",
        numberedSteps: [
          {
            num: "01",
            title: "Assigning tasks while the agenda is discussed",
            paragraphs: [
              [
                {
                  text: "Split-screen meeting view: independently scrolling agenda on the left, live next-step tasks on the right.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/sana-meeting-agenda-poster-vid.mp4",
                  poster: "/sites/ritik/videos/sana-meeting-agenda-poster.webp",
                  width: 960,
                  height: 540,
                },
              },
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/sana-agenda-flow.mp4",
                  poster: "/sites/ritik/videos/sana-agenda-flow-poster.webp",
                  width: 960,
                  height: 540,
                },
              },
            ],
          },
          {
            num: "02",
            title: "Speeding up only what people use often",
            paragraphs: [
              [
                {
                  text: "Quarterly goals require thoughtful trade-offs, so the goal-cascade tree kept deliberate friction instead of one-click automation.",
                  key: true,
                },
              ],
            ],
            media: [
              {
                kind: "video",
                video: {
                  src: "/sites/ritik/videos/sana-goals-tree.mp4",
                  poster: "/sites/ritik/videos/sana-goals-tree-poster.webp",
                  width: 960,
                  height: 540,
                },
              },
            ],
          },
        ],
      },
      {
        id: "outcome",
        title: "What changed",
        numberedSteps: [
          {
            num: "01",
            title: "Tasks, Goals, and Meetings unified daily.",
            paragraphs: [
              [
                {
                  text: "Founders run decision meetings straight out of Goals and leave meetings with tasks already assigned and visible across all 7 companies.",
                  key: true,
                },
              ],
            ],
          },
          {
            num: "02",
            title: "What I'd change now",
            paragraphs: [
              [
                {
                  text: "Build the consistency guard agent while designing early modules instead of catching drift manually weeks later.",
                  key: false,
                },
              ],
            ],
          },
        ],
      },
      {
        id: "credits",
        title: "Credits",
        introParagraphs: [
          [
            { text: "Sri, Prateek, and Saurabh", key: true },
            {
              text: " alongside the Shifu portfolio teams who tested unfinished builds daily.",
              key: false,
            },
          ],
        ],
      },
    ],
    prev: { id: "photon-pulse", label: "Photon Pulse" },
    next: { id: "shifu-ventures-site", label: "Shifu Ventures" },
  },
};

const COMPACT_WORK_META: Record<
  Exclude<RitikPageId, "home" | "work" | "ai" | "about" | "photon-pulse" | "sana">,
  {
    title: string;
    category: string;
    year: string;
    subtitle: string;
    heroImage: string;
    backTarget: "work" | "ai";
    story: string[];
  }
> = {
  "shifu-ventures-site": {
    title: "Shifu Ventures",
    category: "Website design",
    year: "2025-26",
    subtitle:
      "Took the venture studio's website in-house. Redesigned it entirely with AI.",
    heroImage: "/sites/ritik/images/sv-site-01.jpg",
    backTarget: "work",
    story: [
      "Moved Shifu Ventures' entire marketing presence from outsourced Webflow retainers into a clean, fast in-house Next.js codebase designed and built with AI tooling.",
      "Clarified the studio's co-building model alongside interactive comparisons and before/after transformations across portfolio companies.",
    ],
  },
  "shifu-foundation-site": {
    title: "Shifu Foundation",
    category: "Website design",
    year: "2025-26",
    subtitle:
      "Vibe-coded a website for a nonprofit that works for India's next generation of entrepreneurs.",
    heroImage: "/sites/ritik/images/sf-site-01.jpg",
    backTarget: "work",
    story: [
      "Designed and shipped the complete site showcasing grassroots founders across Tier 2 and Tier 3 Indian districts, the Bharat SaaS Yatra, and Fellowship pillars.",
      "Built custom internal tooling (like the Map Rig) to iterate on an interactive district-level map of India without bottlenecks.",
    ],
  },
  "map-rig": {
    title: "The map rig",
    category: "AI tool",
    year: "2025",
    subtitle:
      "The map was too complex to describe in words, so I built controls to shape it directly.",
    heroImage: "/sites/ritik/images/tool-map-rig.jpg",
    backTarget: "ai",
    story: [
      "Prompting spatial isometric projections, label clearances, and pin offsets across an interactive map of India was slow and imprecise.",
      "Built a live slider rig directly inside the dev environment so every coordinate, camera tilt, and marker cluster could be tuned visually in real time and exported cleanly into code.",
    ],
  },
  "copy-agent": {
    title: "The copy agent",
    category: "AI agent",
    year: "2025",
    subtitle: "Nobody waits on me for a copy change anymore.",
    heroImage: "/sites/ritik/images/tool-copy-agent.jpg",
    backTarget: "ai",
    story: [
      "Founders and marketing teammates previously waited on engineering or design tickets just to tweak headlines and paragraphs on studio sites.",
      "Built an inline editing agent where anyone can double-click any text block directly on the preview site, rewrite copy with tone constraints, and open a clean PR automatically.",
    ],
  },
  "deck-skill": {
    title: "The deck skill",
    category: "Skill",
    year: "2025-26",
    subtitle: "My team makes on-brand decks now without pulling me in.",
    heroImage: "/sites/ritik/images/tool-deck-skill.jpg",
    backTarget: "ai",
    story: [
      "Captured grid ratios, typographic hierarchy, accent rules, and narrative pacing into a repeatable AI presentation skill.",
      "Non-designers generate sharp, on-brand investor and partner decks directly from structured bullet notes without turning the designer into a bottleneck.",
    ],
  },
  "consistency-guard": {
    title: "The consistency guard",
    category: "AI agent",
    year: "2026",
    subtitle:
      "The design details I used to catch by hand, caught automatically before anything ships.",
    heroImage: "/sites/ritik/images/tool-consistency-guard.jpg",
    backTarget: "ai",
    story: [
      "Born out of shipping 6 Sana modules rapidly — an automated design QA reviewer comparing PR UI changes against repository tokens, spacing scales, and contrast thresholds.",
    ],
  },
  "shaping-3d": {
    title: "Shaping 3D",
    category: "Product design",
    year: "2023",
    subtitle: "Designed software to run industrial 3D printers from anywhere.",
    heroImage: "/sites/ritik/images/thumb-shaping-3d.jpg",
    backTarget: "work",
    story: [
      "Remote telemetry, print-queue scheduling, and live build-plate monitoring for industrial additive manufacturing teams — cutting client operating costs by 40% within 10 weeks.",
    ],
  },
  "novo-cinemas": {
    title: "Novo Cinemas",
    category: "Kiosk design",
    year: "2024",
    subtitle: "Designed a kiosk experience in English and Arabic.",
    heroImage: "/sites/ritik/images/thumb-novo-cinemas.jpg",
    backTarget: "work",
    story: [
      "Self-service cinema ticketing and concessions kiosk engineered for bi-directional LTR English and RTL Arabic layouts in high-glare theater lobbies.",
    ],
  },
  "pitch-decks": {
    title: "Pitch decks",
    category: "Deck design",
    year: "2025-26",
    subtitle:
      "Designed multiple decks, one behind ~$500K raised and one that won a spot from 450 applicants.",
    heroImage: "/sites/ritik/images/thumb-pitch-decks.jpg",
    backTarget: "work",
    story: [
      "Strategic storytelling and crisp data spreads turning complex technical and legal theses into clear investment narratives.",
    ],
  },
  "shifu-den": {
    title: "Shifu Den",
    category: "Website design",
    year: "2025-26",
    subtitle:
      "Vibe-coded a website for our office where anyone can book the space.",
    heroImage: "/sites/ritik/images/thumb-shifu-den.jpg",
    backTarget: "work",
    story: [
      "Interactive virtual space walkthrough and community event showcase built quickly with AI coding workflows for Bengaluru founders visiting the studio.",
    ],
  },
  youngun: {
    title: "Youngun",
    category: "Product design",
    year: "2024",
    subtitle:
      "Designed a product that manages an ad agency's creative content efficiently.",
    heroImage: "/sites/ritik/images/thumb-youngun.jpg",
    backTarget: "work",
    story: [
      "Centralized creator onboarding, brief tracking, and asset approval pipelines built for fast-moving social campaign teams.",
    ],
  },
  "shifu-office-and-brand": {
    title: "Shifu office and brand",
    category: "Office design",
    year: "2025-26",
    subtitle:
      "Worked on the studio's branding and designed our office as a walk-through pitch.",
    heroImage: "/sites/ritik/images/thumb-office-and-brand.jpg",
    backTarget: "work",
    story: [
      "Physical spatial layout, brand installations, and wayfinding turning the Shifu Ventures studio space in Bengaluru into an experiential narrative for visiting founders.",
    ],
  },
};

export function getCaseStudy(id: RitikPageId): CaseStudyData | null {
  if (id in CASE_STUDIES) return CASE_STUDIES[id];
  if (id in COMPACT_WORK_META) {
    const item = COMPACT_WORK_META[id as keyof typeof COMPACT_WORK_META];
    return {
      id,
      title: item.title,
      category: item.category,
      year: item.year,
      subtitle: item.subtitle,
      backTarget: item.backTarget,
      backLabel: item.backTarget === "ai" ? "Back to AI" : "Back to work",
      meta: [
        { label: "Discipline", lines: [item.category] },
        { label: "Timeline", lines: [item.year] },
        { label: "Studio", lines: ["Ritik Goyal"] },
      ],
      sections: [
        {
          id: "overview",
          title: "Overview",
          introParagraphs: item.story.map((p) => [{ text: p, key: true }]),
          media: [
            {
              kind: "image",
              image: {
                src: item.heroImage,
                alt: item.title,
                width: 1600,
                height: 1000,
              },
            },
          ],
        },
      ],
    };
  }
  return null;
}
