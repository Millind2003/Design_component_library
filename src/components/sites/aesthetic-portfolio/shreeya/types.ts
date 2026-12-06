export type ShreeyaProjectSlug =
  | "wibey"
  | "policyvisualizer"
  | "defenderx"
  | "credentialmanagement"
  | "traces"
  | "tokenmind"
  | "sharedsecrets";

export interface ProjectSummary {
  slug: ShreeyaProjectSlug;
  title: string;
  subtitle: string;
  image: string;
  group: "selected" | "other";
  aspectClass: string;
}

export interface CaseStudySolution {
  id: string;
  title: string;
  lead?: string;
  body: string[];
  mediaType?: "video" | "image" | "split";
  mediaSrc?: string;
  splitBefore?: string;
  splitAfter?: string;
  splitBeforeLabel?: string;
  splitAfterLabel?: string;
  extraImage?: string;
}

export interface CaseStudyData {
  slug: ShreeyaProjectSlug;
  title: string;
  summary: string;
  role: string;
  duration: string;
  audioSrc?: string;
  heroImage: string;
  fullCaseStudyUrl?: string;
  challengeTitle: string;
  challengeParagraphs: string[];
  challengeBullets?: string[];
  challengeClosing?: string;
  solutions: CaseStudySolution[];
  howItCameTogether?: string;
  impactHeading: string;
  impactCards?: Array<{ title: string; detail: string }>;
  impactTable?: Array<{ metric: string; value: string }>;
  reflectionTitle: string;
  reflectionParagraphs: string[];
}
