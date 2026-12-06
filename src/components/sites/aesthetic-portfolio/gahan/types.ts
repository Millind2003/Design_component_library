export type GahanPageId =
  | "home"
  | "about"
  | "photography"
  | "arkade"
  | "audioviz"
  | "polls"
  | "circles"
  | "spacedots";

export type CarouselEffectId = "stretch" | "bulge" | "drum" | "shatter" | "thanos";

export type EffectTabLabel = "Stretch" | "Bulge" | "Drum" | "Shatter" | "Dust";

export interface ProjectCard {
  slug: string;
  title: string;
  image: string;
  interactiveSlug?: GahanPageId;
  accent: string;
}

export interface ProjectMetaItem {
  label: string;
  value?: string;
  links?: Array<{ label: string; href: string }>;
}

export type ProjectBlock =
  | {
      type: "embed";
      src: string;
      title: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
    }
  | {
      type: "video";
      src: string;
      width: number;
      height: number;
    }
  | {
      type: "gestures";
      items: Array<{
        index: number;
        caption: string;
      }>;
    }
  | {
      type: "text";
      heading: string;
      paragraphs: string[];
      notes?: Array<{
        term: string;
        detail: string;
      }>;
    };

export interface ProjectDetail {
  slug: "arkade" | "audioviz" | "polls" | "circles";
  title: string;
  summary: string;
  summaryLink?: {
    label: string;
    pageId: GahanPageId;
    prefix?: string;
    suffix?: string;
  };
  accentColor: string;
  nextColor: string;
  nextSlug: string;
  nextTitle: string;
  nextImage: string;
  nextVariant?: "arkade" | "audioviz" | "circles" | "lumonote" | "polls";
  protected?: boolean;
  meta: ProjectMetaItem[];
  blocks: ProjectBlock[];
}

export interface AboutPhoto {
  src: string;
  tiltDeg: number;
  alt: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}
