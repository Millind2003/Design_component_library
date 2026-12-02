export interface CuLink {
  label: string;
  href: string;
  current?: boolean;
}

export interface CuNav {
  links: CuLink[];
  cta: CuLink;
  connect: { label: string; links: CuLink[] };
}

export interface CuHero {
  title: string[];
  description: string;
  cta: CuLink;
  decor: string;
  decorMobile: string;
}

export interface CuAbout {
  pill: string;
  statementOut: string;
  statementIn: string;
  decorLeft: string;
  decorRight: string;
}

export interface CuLoop {
  marquee: string;
  video: string;
  heading: string;
  paragraphs: string[];
  cta: CuLink;
}

export interface CuFeature {
  image: string;
  icon: string;
  title: string;
  body: string;
}

export interface CuFeatures {
  pill: string;
  heading: string;
  items: CuFeature[];
}

export interface CuPartner {
  name: string;
  href: string;
  photo: string;
  logoBlack: string;
  logoWhite: string;
}

export interface CuPartners {
  pill: string;
  heading: string;
  paragraphs: string[];
  items: CuPartner[];
}

export interface CuPost {
  image: string;
  category: string;
  title: string;
  excerpt: string;
  href: string;
}

export interface CuBlogs {
  pill: string;
  heading: string;
  cta: string;
  rows: [CuPost, CuPost][];
}

export interface CuCta {
  heading: string;
  description: string;
  cta: CuLink;
  imageLeft: string;
  imageRight: string;
}

export interface CuFooter {
  columns: { label: string; links: CuLink[] }[];
  decor: string;
  logoLayers: string[];
  credit: string;
  agency: CuLink;
  legal: CuLink[];
}

export interface CuSite {
  nav: CuNav;
  hero: CuHero;
  about: CuAbout;
  loop: CuLoop;
  features: CuFeatures;
  partners: CuPartners;
  blogs: CuBlogs;
  cta: CuCta;
  footer: CuFooter;
}
