export type RitikPageId =
  | "home"
  | "work"
  | "ai"
  | "about"
  | "photon-pulse"
  | "sana"
  | "shifu-ventures-site"
  | "shifu-foundation-site"
  | "map-rig"
  | "copy-agent"
  | "deck-skill"
  | "consistency-guard"
  | "shaping-3d"
  | "novo-cinemas"
  | "pitch-decks"
  | "shifu-den"
  | "youngun"
  | "shifu-office-and-brand";

export type WorkCategoryFilter =
  | "all"
  | "product-design"
  | "website-design"
  | "others";

export interface StripTile {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface TextRun {
  text: string;
  key?: boolean;
  glue?: boolean;
  page?: RitikPageId;
  hash?: string;
}

export interface PrincipleItem {
  title: string;
  body: TextRun[];
}

export interface WorkProject {
  id: RitikPageId;
  categoryLabel: string;
  filterKey: Exclude<WorkCategoryFilter, "all">;
  title: string;
  year: string;
  summary: string;
  thumbnail: string;
  thumbnailAlt: string;
  cursorLabel: string;
}

export interface AiToolCard {
  id: RitikPageId;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ScreenItem {
  src: string;
  alt: string;
}

export interface VideoMedia {
  src: string;
  poster: string;
  width: number;
  height: number;
  caption?: string;
  replay?: boolean;
}

export interface StillMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export type CaseMedia =
  | { kind: "video"; video: VideoMedia }
  | { kind: "image"; image: StillMedia };

export interface CaseNumberedStep {
  num: string;
  title: string;
  paragraphs: TextRun[][];
  bullets?: TextRun[][];
  media?: CaseMedia[];
}

export interface CaseSubBlock {
  eyebrow?: string;
  heading?: string;
  paragraphs: TextRun[][];
  bullets?: TextRun[][];
  media?: CaseMedia[];
}

export interface CaseSection {
  id: string;
  title: string;
  introParagraphs?: TextRun[][];
  numberedSteps?: CaseNumberedStep[];
  subBlocks?: CaseSubBlock[];
  media?: CaseMedia[];
}

export interface CaseMetaItem {
  label: string;
  lines: string[];
}

export interface CaseMetricItem {
  value: string;
  caption: string;
}

export interface CaseStudyData {
  id: RitikPageId;
  title: string;
  category: string;
  year: string;
  subtitle: string;
  backTarget: "work" | "ai" | "home";
  backLabel: string;
  meta: CaseMetaItem[];
  metrics?: CaseMetricItem[];
  confidentialNote?: string;
  sections: CaseSection[];
  prev?: { id: RitikPageId; label: string };
  next?: { id: RitikPageId; label: string };
}
