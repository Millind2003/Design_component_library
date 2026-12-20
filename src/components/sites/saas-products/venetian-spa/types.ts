export type VenetianPageId =
  | "home"
  | "about"
  | "services"
  | "headspa"
  | "location"
  | "gift-card"
  | "policy";

export interface SensorySlide {
  id: string;
  title: string;
  targetPage: VenetianPageId;
  image: string;
}

export interface ReviewCard {
  id: string;
  author: string;
  quote: string;
  column: "left" | "right";
}

export interface InstagramPost {
  id: string;
  caption: string;
  tag?: string;
  image: string;
  likes: string;
  postedAt: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface SpaLocationInfo {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string[];
  image: string;
  note?: string;
}
