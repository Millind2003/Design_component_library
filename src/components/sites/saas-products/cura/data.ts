import type { CuSite } from "./types";

const A = "/sites/cura";

/** Real copy and assets from curaclimate.com (home page, Nov 2026). */
export const cura: CuSite = {
  nav: {
    links: [
      { label: "Home", href: "/cura", current: true },
      { label: "Technology", href: "#technology" },
      { label: "About", href: "#about" },
      { label: "Press", href: "#press" },
      { label: "Careers", href: "#careers" },
    ],
    cta: { label: "Speak with us", href: "#contact" },
    connect: { label: "CONNECT", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/curaclimate" }] },
  },

  hero: {
    title: ["Decarbonized", "cement, today."],
    description:
      "CURA removes cement’s process emissions upstream — enabling deep decarbonization without replacing feedstocks, plants, or industry standards.",
    cta: { label: "Speak with us", href: "#contact" },
    decor: `${A}/hero-decor.webp`,
    decorMobile: `${A}/hero-decor-mobile.webp`,
  },

  about: {
    pill: "Cement emissions are no longer abstract.",
    statementOut:
      "For decades, cement’s climate impact was treated as a global statistic — significant, but distant. Today, that abstraction has collapsed. Emissions are tracked, priced, disclosed, and scrutinized in real time.",
    statementIn:
      "Cement production is responsible for 8% of global CO2 emissions. That’s as many as all cars and trucks combined globally. CURA’s technology is cost-effective, retrofit-ready, low-energy and reduces the carbon emissions that come from cement manufacturing by 85%.",
    decorLeft: `${A}/about-decor-left.webp`,
    decorRight: `${A}/about-decor-right.webp`,
  },

  loop: {
    marquee: "Decarbonizing cement at the source.",
    video: `${A}/loop.mp4`,
    heading: "Designed to decarbonize, at today's cost.",
    paragraphs: [
      "CURA separates process CO2 at its source — before it enters the kiln system. This approach enables substantial emissions reduction while preserving core plant configuration and material performance.",
      "By upgrading production rather than replacing it, CURA supports practical deployment within existing cement facilities without adding a green premium.",
    ],
    cta: { label: "Learn about our tech", href: "#technology" },
  },

  features: {
    pill: "MEETING INDUSTRY WHERE IT’S At",
    heading: "Decarbonization that fits industry reality",
    items: [
      {
        image: `${A}/features/01.webp`,
        icon: `${A}/features/icon-01.svg`,
        title: "Making the cement that industry uses",
        body: "Our process is supply chain ready. By starting with limestone and producing industry-standard Ordinary Portland Cement, CURA delivers full compatibility with today’s infrastructure.",
      },
      {
        image: `${A}/features/02.webp`,
        icon: `${A}/features/icon-02.svg`,
        title: "Low cost and low energy",
        body: "Cement’s biggest emissions come from the chemical reaction that creates clinker. This approach goes straight to that source, rather than focusing only on fuel or efficiency improvements.",
      },
      {
        image: `${A}/features/03.webp`,
        icon: `${A}/features/icon-03.svg`,
        title: "Retrofitting existing facilities",
        body: "Our technology integrates with cement plant operations for precalcination carbon capture of the CO2 emissions from limestone",
      },
    ],
  },

  partners: {
    pill: "THE CURA ECOSYSTEM",
    heading: "Partners & Collaborators",
    paragraphs: [
      "CURA works alongside industrial operators, academic institutions, and strategic collaborators to validate and scale its upstream approach.",
      "Our focus is disciplined progress from laboratory validation through pilot deployment.",
    ],
    items: [
      { name: "Captura", href: "https://capturacorp.com/", photo: `${A}/partners/captura.webp`, logoBlack: `${A}/partners/captura-black.webp`, logoWhite: `${A}/partners/captura-white.webp` },
      { name: "UCeed", href: "https://www.ucalgary.ca/uceed", photo: `${A}/partners/uceed.webp`, logoBlack: `${A}/partners/uceed-black.webp`, logoWhite: `${A}/partners/uceed-white.webp` },
      { name: "NorthX Climate Tech", href: "https://northx.ca/", photo: `${A}/partners/northx.webp`, logoBlack: `${A}/partners/northx-black.webp`, logoWhite: `${A}/partners/northx-white.webp` },
      { name: "Amplify Capital", href: "https://amplifycapital.ca/", photo: `${A}/partners/amplify.webp`, logoBlack: `${A}/partners/amplify-black.webp`, logoWhite: `${A}/partners/amplify-white.webp` },
      { name: "Zacua Ventures", href: "https://zacuaventures.com/", photo: `${A}/partners/zacua.webp`, logoBlack: `${A}/partners/zacua-black.webp`, logoWhite: `${A}/partners/zacua-white.webp` },
      { name: "Acciona", href: "https://www.acciona.com/", photo: `${A}/partners/acciona.webp`, logoBlack: `${A}/partners/acciona-black.webp`, logoWhite: `${A}/partners/acciona-white.webp` },
      { name: "Aecon", href: "https://www.aecon.com/", photo: `${A}/partners/aecon.webp`, logoBlack: `${A}/partners/aecon-black.webp`, logoWhite: `${A}/partners/aecon-white.webp` },
      { name: "Grand Forks Concrete", href: "https://www.grandforksconcrete.com/", photo: `${A}/partners/grand-forks.webp`, logoBlack: `${A}/partners/grand-forks-black.webp`, logoWhite: `${A}/partners/grand-forks-white.webp` },
    ],
  },

  blogs: {
    pill: "NEWS & PRESS",
    heading: "Progress, partnerships, and industry recognition",
    cta: "Read Article",
    rows: [
      [
        {
          image: `${A}/press/one-year.webp`,
          category: "Announcements",
          title: "CURA Marks One Year Since Emerging from Stealth",
          excerpt:
            "One year after emerging from stealth on November 4, 2025, CURA is marking a year of significant progress in developing its electrochemical technology to decarbonize cement production, one of the world’s largest industrial sources of CO₂ emissions.",
          href: "#press",
        },
        {
          image: `${A}/press/seed.webp`,
          category: "Announcements",
          title: "CURA Raises $10 Million USD to Advance Technology to Electrify and Decarbonize Cement Production",
          excerpt: "Funding will support CURA’s 100 tonnes per year pilot plant, commercial demonstration facility engineering, and team expansion",
          href: "#press",
        },
      ],
      [
        {
          image: `${A}/press/mini-pilot.webp`,
          category: "Announcements",
          title: "CURA’s Mini-Pilot Is Operational",
          excerpt: "CURA achieves important technical milestone with commissioning of our 5-kilogram-per-day mini-pilot",
          href: "#press",
        },
        {
          image: `${A}/press/bba.webp`,
          category: "Announcements",
          title: "CURA Selects BBA Engineering to Lead Conceptual Design Study for Commercial Decarbonized Cement Demonstration Facility",
          excerpt: "CURA advances toward commercial-scale decarbonized cement production in partnership with Grand Forks Concrete",
          href: "#press",
        },
      ],
    ],
  },

  cta: {
    heading: "An at-the-source approach to cement decarbonization",
    description: "CURA is building a practical pathway for producers to reduce process emissions this decade — without replacing their plants.",
    cta: { label: "Speak with us", href: "#contact" },
    imageLeft: `${A}/cta-left.webp`,
    imageRight: `${A}/cta-right.webp`,
  },

  footer: {
    columns: [
      {
        label: "Company",
        links: [
          { label: "Technology", href: "#technology" },
          { label: "About CURA", href: "#about" },
          { label: "Careers", href: "#careers" },
          { label: "News & Press", href: "#press" },
          { label: "Contact", href: "#contact" },
        ],
      },
      { label: "CONNECT", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/curaclimate" }] },
    ],
    decor: `${A}/footer/coordinates.svg`,
    logoLayers: [`${A}/footer/cura-1.svg`, `${A}/footer/cura-2.svg`, `${A}/footer/cura-3.svg`, `${A}/footer/cura-4.svg`],
    credit: "© 2026 CURA. All rights reserved.",
    agency: { label: "Website by Yugen Agency", href: "https://www.yugenagency.co/" },
    legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Cookies Settings", href: "#cookies" },
    ],
  },
};
