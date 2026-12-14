import type { DataTableDef, EngineNode, GoalWord, ShowcaseTile } from "./types";

export const OK_ASSETS = {
  logo: "/sites/originkit/originkit-logo.svg",
  avatar: "/sites/originkit/avatars/maya-lin.svg",
} as const;

export const SHOWCASE_ROWS: ShowcaseTile[][] = [
  [
    {
      id: "relaywave",
      title: "Relaywave",
      image: "/sites/originkit/_img/171d587f86-1440.png",
    },
    {
      id: "relay-support",
      title: "Relay Customer Support",
      image: "/sites/originkit/_img/467ddf6265-1440.png",
    },
    {
      id: "errand",
      title: "Errand",
      image: "/sites/originkit/_img/da77b21de5-800.jpg",
    },
    {
      id: "pulseboard",
      title: "Pulseboard",
      image: "/sites/originkit/_img/06bacc1a80-800.jpg",
    },
  ],
  [
    {
      id: "support-os",
      title: "Support Workspace",
      image: "/sites/originkit/_img/e36b578688-1440.png",
    },
    {
      id: "strider",
      title: "Strider S-04",
      image: "/sites/originkit/_img/37cc613ec1-1440.png",
    },
    {
      id: "sundial",
      title: "Sundial",
      image: "/sites/originkit/_img/204b983488-800.jpg",
    },
    {
      id: "studio-3d",
      title: "Rollhouse Studio",
      image: "/sites/originkit/_img/3aa92bb109-1440.png",
    },
  ],
  [
    {
      id: "grid-os",
      title: "Horizon Engine",
      image: "/sites/originkit/_img/a919b394f4-1440.png",
    },
    {
      id: "rollhouse",
      title: "Game Night",
      image: "/sites/originkit/_img/bfd6e323df-800.jpg",
    },
    {
      id: "field-notes",
      title: "Monolith Editorial",
      image: "/sites/originkit/_img/9fb04f05fa-800.jpg",
    },
  ],
];

/**
 * Coordinates operate inside a 1000x560 hub-and-spoke circuit canvas
 * centered on the ORIGINKIT SYSTEMS chip at (500, 280).
 */
export const ENGINE_NODES: EngineNode[] = [
  {
    id: "knowledge",
    label: "Design knowledge & skills",
    hue: 24,
    x: 345,
    y: 44,
    pathD: "M 345 64 C 345 140, 448 135, 464 210",
    align: "center",
  },
  {
    id: "dna",
    label: "Design DNA engine",
    hue: 35,
    x: 655,
    y: 44,
    pathD: "M 655 64 C 655 140, 552 135, 536 210",
    align: "center",
  },
  {
    id: "library",
    label: "Component library",
    hue: 28,
    x: 782,
    y: 122,
    pathD: "M 702 122 C 620 122, 608 232, 568 242",
    align: "right",
  },
  {
    id: "tools",
    label: "Creative tools",
    hue: 18,
    x: 800,
    y: 224,
    pathD: "M 730 224 C 650 224, 622 260, 574 268",
    align: "right",
  },
  {
    id: "builder",
    label: "Component builder",
    hue: 32,
    x: 804,
    y: 334,
    pathD: "M 718 334 C 642 334, 622 294, 574 294",
    align: "right",
  },
  {
    id: "animation",
    label: "Animation engine",
    hue: 22,
    x: 778,
    y: 438,
    pathD: "M 700 438 C 618 438, 608 328, 566 320",
    align: "right",
  },
  {
    id: "critique",
    label: "Design critique engine",
    hue: 40,
    x: 500,
    y: 510,
    pathD: "M 500 486 L 500 356",
    align: "center",
  },
  {
    id: "canvas",
    label: "Creative canvas",
    hue: 20,
    x: 222,
    y: 438,
    pathD: "M 294 438 C 380 438, 392 328, 434 320",
    align: "left",
  },
  {
    id: "agents",
    label: "Multi-agent system",
    hue: 26,
    x: 196,
    y: 334,
    pathD: "M 282 334 C 358 334, 378 294, 426 294",
    align: "left",
  },
  {
    id: "optimization",
    label: "Optimization engine",
    hue: 30,
    x: 200,
    y: 224,
    pathD: "M 282 224 C 358 224, 378 260, 426 268",
    align: "left",
  },
  {
    id: "publishing",
    label: "Publishing infrastructure",
    hue: 16,
    x: 214,
    y: 122,
    pathD: "M 304 122 C 384 122, 392 232, 432 242",
    align: "left",
  },
];

export const DATA_TABLES: DataTableDef[] = [
  {
    id: "trials",
    name: "Free trials",
    count: 342,
    columns: ["Company", "Contact", "Plan tier", "Latency ms", "Status"],
    rows: [
      ["Vanta Mesh", "elena@vantamesh.io", "Edge Pro", "11.4 ms", "Active"],
      ["Kestrel Cloud", "marcus@kestrel.dev", "Enterprise", "9.8 ms", "Onboarding"],
      ["Boreal Labs", "hana@boreal.ai", "Scale", "12.1 ms", "Active"],
      [" Northstar Ops", "devon@northstar.co", "Edge Pro", "14.2 ms", "Trialing"],
      ["Signal Foundry", "priya@signalfoundry.io", "Enterprise", "10.6 ms", "Active"],
      ["Quarry Compute", "jules@quarry.cloud", "Scale", "13.0 ms", "Active"],
    ],
  },
  {
    id: "sales",
    name: "Contact sales",
    count: 7,
    columns: ["Account", "Requester", "Region", "Est. PoPs", "Owner"],
    rows: [
      ["Linearwave Europe", "Henrik Lindqvist", "EU-North", "85+ PoPs", "Maya Lin"],
      ["Solstice FinTech", "Nadia Patel", "US-East", "140+ PoPs", "Maya Lin"],
      ["Cortex Robotics", "Owen Park", "APAC", "60+ PoPs", "Team"],
      ["Draftline Media", "Sofia Alvarez", "US-West", "110+ PoPs", "Maya Lin"],
    ],
  },
  {
    id: "status",
    name: "Status updates",
    count: 1460,
    columns: ["Region", "Route node", "Uptime", "Packet loss", "Updated"],
    rows: [
      ["US-East (IAD)", "iad-edge-04", "99.999%", "0.00%", "2m ago"],
      ["EU-Central (FRA)", "fra-edge-11", "99.998%", "0.01%", "4m ago"],
      ["AP-Northeast (TYO)", "tyo-edge-07", "100.00%", "0.00%", "7m ago"],
      ["US-West (SJC)", "sjc-edge-02", "99.999%", "0.00%", "9m ago"],
    ],
  },
];

export const ANALYTICS_DAYS = [
  { date: "Nov 5", visitors: 310 },
  { date: "Nov 7", visitors: 345 },
  { date: "Nov 9", visitors: 295 },
  { date: "Nov 11", visitors: 590 },
  { date: "Nov 13", visitors: 360 },
  { date: "Nov 15", visitors: 390 },
  { date: "Nov 18", visitors: 1264 },
  { date: "Nov 21", visitors: 420 },
  { date: "Nov 25", visitors: 780 },
  { date: "Nov 29", visitors: 465 },
  { date: "Today", visitors: 350 },
];

export const ANALYTICS_COUNTRIES = [
  { country: "United States", share: "37.0%", pct: 37 },
  { country: "United Kingdom", share: "15.2%", pct: 15 },
  { country: "Germany", share: "13.0%", pct: 13 },
  { country: "Canada", share: "9.4%", pct: 9 },
  { country: "Japan", share: "7.8%", pct: 8 },
];

export const ANALYTICS_PAGES = [
  { path: "/", views: "4,812" },
  { path: "/network", views: "1,940" },
  { path: "/pricing", views: "1,128" },
  { path: "/docs/routing", views: "864" },
];

export const ANALYTICS_SOURCES = [
  { source: "news.ycombinator.com", visits: "1,412" },
  { source: "Direct / None", visits: "980" },
  { source: "x.com", visits: "644" },
  { source: "github.com", visits: "418" },
];

export const GOAL_WORDS: GoalWord[] = [
  { text: "We" },
  { text: "want" },
  { text: "to" },
  { text: "make" },
  { text: "one‑day", accent: true },
  { text: "website", accent: true },
  { text: "delivery", accent: true },
  { text: "the", accent: true },
  { text: "new", accent: true },
  { text: "normal.", accent: true },
  { text: "With" },
  { text: "AI" },
  { text: "and" },
  { text: "the" },
  { text: "right" },
  { text: "system," },
  { text: "you" },
  { text: "can" },
  { text: "spend" },
  { text: "less" },
  { text: "time" },
  { text: "building" },
  { text: "and" },
  { text: "more" },
  { text: "time" },
  { text: "exploring" },
  { text: "ideas" },
  { text: "and" },
  { text: "pushing", accent: true },
  { text: "creative", accent: true },
  { text: "boundaries.", accent: true },
];
