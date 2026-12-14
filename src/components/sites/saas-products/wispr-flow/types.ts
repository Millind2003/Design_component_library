export type WisprTabId = "dictation" | "notetaker" | "business" | "pricing" | "lab";

export type FeatureKey = "languages" | "vocabulary" | "snippets" | "tone";

export type TonePresetKey = "formal" | "casual" | "very-casual";

export interface HeroRibbonSample {
  id: string;
  label: string;
  rawSegments: Array<{
    text: string;
    kind: "plain" | "filler" | "correction";
  }>;
  cleanedOutput: string;
  durationLabel: string;
}

export interface HowItWorksStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  appLabel: string;
  appAccent: string;
  rawSpeech: string;
  highlights: Array<{
    label: string;
    kind: "filler" | "correction" | "repetition";
  }>;
  finalText: string;
}

export interface FeatureItem {
  id: FeatureKey;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

export interface TestimonialCard {
  id: string;
  variant: "person" | "press" | "case-study";
  bgColor: string;
  textColor: string;
  quote: string;
  author: string;
  role: string;
  avatar?: string;
  badgeLogo?: string;
  metricLeft?: { value: string; label: string };
  metricRight?: { value: string; label: string };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
}

export interface PricingTier {
  id: "free" | "pro" | "growth" | "enterprise";
  name: string;
  tagBg: string;
  tagColor: string;
  monthlyPrice: string;
  annualPrice: string;
  priceSuffix: string;
  tagline: string;
  ctaLabel: string;
  ctaVariant: "dark" | "lilac";
  highlights: string[];
}

export interface PricingMatrixRow {
  feature: string;
  free: string;
  pro: string;
  growth: string;
  enterprise: string;
}

export interface LabArticle {
  id: string;
  category: "Research" | "Model" | "Product";
  title: string;
  summary: string;
  date: string;
  readTime: string;
}
