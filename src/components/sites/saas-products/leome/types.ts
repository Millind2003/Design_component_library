/** Content shapes for the leome-and-partners.com clone (single-page Webflow site). */

export type LeomeLink = { label: string; href: string; current?: boolean };

export type LeomeImage = { src: string; alt: string; width: number; height: number };

export type LeomeExpertise = {
  number: string;
  title: string;
  items: string[];
  /** data-parallax-start / -end in percent (yPercent tween across the viewport). */
  parallax: [number, number];
};

export type LeomeInsight = {
  image: LeomeImage;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  /** Text shown in the custom cursor bubble while hovering. */
  cursorText: string;
  wide?: boolean;
};

export type LeomeSite = {
  name: { first: string; amp: string; second: string };
  menuLabel: string;
  nav: LeomeLink[];
  navWords: string[];
  hero: {
    words: [string, string, string, string];
    image: LeomeImage;
    bottom: string[];
  };
  intro: { text: string; image: LeomeImage };
  expertise: { heading: string; cta: LeomeLink; items: LeomeExpertise[] };
  team: { heading: string; cta: LeomeLink; image: LeomeImage };
  insights: { heading: string; items: LeomeInsight[] };
  footer: {
    links: LeomeLink[];
    hoursLabel: string;
    hours: string[];
    display: string;
    credit: LeomeLink;
    legal: LeomeLink[];
    background: LeomeImage;
  };
};
