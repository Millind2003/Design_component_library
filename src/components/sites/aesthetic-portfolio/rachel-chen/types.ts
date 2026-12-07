export type RachelPageId =
  | "work"
  | "fun"
  | "notes"
  | "about"
  | "openai"
  | "notion"
  | "figma";

export interface RachelProjectCard {
  id: string;
  title: string;
  tag: string;
  mediaSrc: string;
  mediaType: "video" | "image";
  caseStudyPage?: "openai" | "notion" | "figma";
  externalHref?: string;
  cursorLabel: "View project" | "Coming soon";
  aspectClass: string;
}

export type RachelFunCategory = "All" | "Hackathon" | "Code" | "Design Concept";

export interface RachelFunItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<RachelFunCategory, "All">;
  mediaSrc: string;
  mediaType: "video" | "image";
  href: string;
  aspectClass: string;
}

export type RachelNoteColor = "lavender" | "green" | "yellow" | "pink" | "blue";

export interface RachelVisitorNote {
  id: string;
  authorName: string;
  message: string;
  color: RachelNoteColor;
  rotation: number;
}

export interface RachelExperienceItem {
  period: string;
  company: string;
  role: string;
  isCurrent?: boolean;
}

export interface RachelPhotoGroup {
  number: string;
  label: string;
  photos: { src: string; alt: string; spanClass?: string }[];
}
