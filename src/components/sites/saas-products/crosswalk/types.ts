/** Content shapes for the crosswalk.cl clone (single-page Webflow site, EN locale). */

export type CwImage = { src: string; alt: string; width: number; height: number };

export type CwSectionHeader = {
  /** Two lines, rendered with a <br>. */
  title: [string, string];
  label: string;
  summary: string;
};

export type CwValue = {
  number: string;
  title: string;
  summary: string;
  graphic: "responsibility" | "industry" | "efficiency";
};

export type CwService = {
  number: string;
  title: string;
  image: CwImage;
  paragraphs: string[];
  /** Odd items put the image left / tag right; even items mirror. */
  reverse?: boolean;
};

export type CwMember = {
  name: string;
  role: string;
  image: CwImage;
  focus: string;
  bio: string[];
};

export type CwStory = { number: string; title: string; paragraphs: string[]; image: CwImage };

export type CwSite = {
  nav: { eng: string; esp: string; contact: string };
  cookie: { title: string; text: string; reject: string; accept: string; choose: string };
  hero: { title: [string, string]; subtitle: string };
  statement: string;
  values: { header: CwSectionHeader; items: CwValue[] };
  quote1: { text: string; author: string; image: CwImage };
  services: { header: CwSectionHeader; items: CwService[] };
  team: { header: CwSectionHeader; members: CwMember[] };
  humans: CwSectionHeader;
  quote2: { text: string; author: string; image: CwImage };
  stories: CwStory[];
  footer: {
    title: string;
    summary: string;
    placeholders: { name: string; email: string; message: string };
    submit: string;
    contactLabel: string;
    email: string;
  };
};
