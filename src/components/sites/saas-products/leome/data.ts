import type { LeomeSite } from "./types";

/** leome-and-partners.com content, in document order. All hrefs are site-relative. */
export const leome: LeomeSite = {
  name: { first: "Leome", amp: "&", second: "Partners" },
  menuLabel: "Menü",
  nav: [
    { label: "Home", href: "/", current: true },
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#team" },
    { label: "Insights", href: "/#insights" },
    { label: "Contact", href: "mailto:info@leome-and-partners.com" },
  ],
  navWords: ["Legal advice made simple.", "info@leome-and-partners.com"],
  hero: {
    words: ["Legal", "advice", "made", "simple"],
    image: {
      src: "/sites/leome/hero.webp",
      alt: "A business card with a green design and a lion signet",
      width: 1600,
      height: 1067,
    },
    bottom: ["Corporate", "Employment", "Real Estate", "Technology & IP"],
  },
  intro: {
    text:
      "Legal advice should be straightforward, not complicated. We combine deep expertise with clear thinking – serving businesses, institutions and individuals who expect more from their counsel.",
    image: { src: "/sites/leome/office-screen.webp", alt: "", width: 2000, height: 1333 },
  },
  expertise: {
    heading: "Our areas of expertise",
    cta: { label: "Our Services", href: "/#services" },
    items: [
      {
        number: "01",
        title: "Corporate",
        items: [
          "Mergers & Acquisitions",
          "Corporate Governance",
          "Joint Ventures & Restructuring",
          "Private Equity & Venture Capital",
          "Shareholder Agreements",
        ],
        parallax: [20, -10],
      },
      {
        number: "02",
        title: "Employment",
        items: [
          "Employment Contracts",
          "Executive Compensation",
          "Works Council & Collective Agreements",
          "Workplace Investigations",
          "HR Compliance & Policy",
        ],
        parallax: [30, -10],
      },
      {
        number: "03",
        title: "Real Estate",
        items: [
          "Acquisition & Disposal",
          "Commercial Leases & Development",
          "Real Estate Finance",
          "Construction & Planning Law",
          "Asset Management",
        ],
        parallax: [40, -15],
      },
      {
        number: "04",
        title: "Technology & IP",
        items: [
          "Software Licensing Agreements",
          "Data Protection & GDPR",
          "Intellectual Property Protection",
          "AI & Emerging Technologies",
          "IT Contracts & Outsourcing",
        ],
        parallax: [20, -10],
      },
    ],
  },
  team: {
    heading: "A team that makes a difference. United by expertise.",
    cta: { label: "About us", href: "/#team" },
    image: { src: "/sites/leome/phone-team.webp", alt: "", width: 2000, height: 1333 },
  },
  insights: {
    heading: "Latest Insights",
    items: [
      {
        image: { src: "/sites/leome/insight-ai-regulations.webp", alt: "", width: 1080, height: 720 },
        tag: "Business",
        date: "30 Jul 2026",
        title: "AI Regulation and Liability: Current Issues from the Industry's Perspective",
        excerpt:
          "The EU AI Act is reshaping how companies develop, deploy, and govern artificial intelligence. We analyze what the new obligations mean in practice – and how businesses can prepare now.",
        cursorText: "Coming soon",
        wide: true,
      },
      {
        image: { src: "/sites/leome/insight-brand-building.webp", alt: "", width: 1080, height: 720 },
        tag: "Business",
        date: "12 Jun 2026",
        title: "The History of the Law Firm's Founding",
        excerpt:
          "Our firm was founded on a simple conviction: that outstanding legal advice should be clear & built around the client.",
        cursorText: "Coming soon",
      },
      {
        image: { src: "/sites/leome/insight-corporate-transaction.webp", alt: "", width: 800, height: 533 },
        tag: "Business",
        date: "24 Jun 2026",
        title: "The First Steps in a Corporate Transaction",
        excerpt:
          "Buying, selling, or merging – the early stages of a transaction. A structured approach protects your interests.",
        cursorText: "Coming soon",
      },
    ],
  },
  footer: {
    links: [
      { label: "Services", href: "/#services" },
      { label: "About", href: "/#team" },
      { label: "Leome & Partners", href: "/", current: true },
      { label: "Insights", href: "/#insights" },
      { label: "Contact", href: "mailto:info@leome-and-partners.com" },
    ],
    hoursLabel: "Opening hours:",
    hours: ["Monday to Friday", "08:00am – 16:00pm"],
    display: "Leome & Partners",
    credit: { label: "Design: Lukas Rudrof", href: "https://www.lukas-rudrof.de" },
    legal: [
      { label: "Privacy Policy", href: "/#" },
      { label: "Legal Notice", href: "/#" },
    ],
    background: { src: "/sites/leome/footer-bg.webp", alt: "", width: 1080, height: 720 },
  },
};
