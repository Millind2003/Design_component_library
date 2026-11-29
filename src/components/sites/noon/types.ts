/** Content shapes for the noon.world clone (a custom Shopify theme). */

export type NoonLink = {
  label: string;
  href: string;
  /** `.is-highlight` — the seasonal link that carries the snowflake icon. */
  highlight?: boolean;
};

export type NoonImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type NoonBanner = {
  text: string;
  background: string;
  color: string;
  /** --banner-speed */
  speed: string;
};

export type NoonFooter = {
  newsletterCopy: string;
  emailPlaceholder: string;
  /** Three link columns plus the legal column, desktop order. */
  columns: NoonLink[][];
  privacy: NoonLink;
  accessibility: NoonLink;
  social: { label: string; href: string; icon: string }[];
  disclaimer: string;
  copyright: string;
  mobileCopyright: string;
  symbol: NoonImage;
  wordmark: NoonImage;
  wordmarkVertical: NoonImage;
  backToTop: string;
};

export type NoonSignup = {
  pill: string;
  logo: NoonImage;
  image: string;
  interests: { title: string; choices: string[]; skip: string };
  contact: { title: string[]; placeholder: string; submit: string };
  success: { title: string; message: string; button: string };
};

export type NoonCartEmpty = {
  title: string;
  copy: string;
  recommendations: { href: string; image: NoonImage }[];
  cta: NoonLink;
};

export type NoonHero = {
  /** Colour the header icons take while the hero is in view on mobile. */
  tint: string;
  mobileImage: string;
  desktopImage: string;
  color: string;
  title: string;
  description: string;
  primary: NoonLink;
  secondary: NoonLink;
};

export type NoonTrustItem = { label: string; stars?: boolean };

export type NoonHomeCard = {
  handle: string;
  href: string;
  image: NoonImage;
  rating: number;
  reviews: number;
  title: string;
  price: string;
  tagline: string;
};

export type NoonHome = {
  hero: NoonHero;
  trust: NoonTrustItem[];
  statement: { icon: NoonImage; text: string };
  products: NoonHomeCard[];
  /** "Your <u>mind</u> works…" — the underlined word is wrapped in `<u>`. */
  mindStatement: { before: string; underlined: string; after: string };
  science: { text: string; cta: NoonLink; image: NoonImage; desktopImage: string };
  ethos: { splash: NoonImage; gummy: NoonImage; cta: NoonLink };
  promoStatement: string;
  promo: { image: NoonImage; sub: string; cta: NoonLink };
  press: (NoonImage & { displayWidth: number })[];
};

/* ---------- content pages (Science / Ethos) ---------- */

export type NoonAccordionItem = {
  summary: string;
  open?: boolean;
  /** Either a list of bullets (Best For) or an HTML string. */
  bullets?: string[];
  html?: string;
};

export type NoonContentBlock =
  | {
      kind: "text-image";
      heading: "h1" | "h2";
      /** `.text-image--flip` puts the image first on desktop; `hero` only on mobile. */
      variant?: "flip" | "hero";
      title: string;
      bodyHtml: string;
      image: NoonImage;
    }
  | { kind: "science-cards"; items: { image: NoonImage; title: string }[] }
  | { kind: "scientists"; intro: string; people: { image: NoonImage; name: string; description: string }[] }
  | {
      kind: "faq-split";
      title: string;
      description: string;
      figures?: { image: NoonImage; caption: string }[];
      items: NoonAccordionItem[];
    }
  | { kind: "hero-image"; image: NoonImage };

export type NoonContentPage = {
  title: string;
  description: string;
  /** body.page-handle-* gradient, if any. */
  background?: string;
  blocks: NoonContentBlock[];
};

/* ---------- herbal index ---------- */

export type NoonHerbBackSection =
  | { label: string; text: string }
  | { label: string; studies: NoonLink[] };

export type NoonHerb = {
  number: string;
  color: string;
  /** The two vitamins have no botanical drawing. */
  icon: NoonImage | null;
  title: string;
  latin: string;
  description: string;
  bestFor: string;
  back: NoonHerbBackSection[];
};

export type NoonHerbalIndex = {
  title: string;
  cover: NoonImage;
  bestForLabel: string;
  herbs: NoonHerb[];
};

/* ---------- FAQ ---------- */

export type NoonFaqGroup = { title: string; items: { question: string; answerHtml: string }[] };

/* ---------- shop ---------- */

export type NoonProductCard = {
  handle: string;
  href: string;
  image: NoonImage;
  /** --card-ar */
  aspect: string;
  badge?: string;
  title: string;
  price: string;
  wasPrice?: string;
  rating?: number;
  reviews?: number;
  tagline: string;
};

export type NoonShopCell =
  | ({ kind: "card" } & NoonProductCard)
  | { kind: "image"; image: NoonImage }
  | { kind: "tile"; background: string; eyebrow: string; title: string };

export type NoonShopRow = {
  /** cards: 3 equal cards. v2: 60% image + card. v3: card + wide image.
   *  v4: card + image + card. promo: tile + cards. */
  layout: "cards" | "v2" | "v3" | "v4" | "promo";
  cells: NoonShopCell[];
};

export type NoonCollection = {
  handle: string;
  title: string;
  banner?: { image: NoonImage; mobileImage: string };
  rows: NoonShopRow[];
};

/* ---------- product ---------- */

export type NoonProduct = {
  handle: string;
  title: string;
  rating: number;
  reviews: number;
  tagColor: string;
  tags: string[];
  descriptionHtml: string;
  benefits: string;
  /** --hero-ar of the sticky media column. */
  heroAspect: string;
  gallery: { image: NoonImage; aspect: string }[];
  /** Pack-size tiles (empty for the kits, which have a single variant). */
  options: string[];
  purchase: {
    /** Single-purchase price, already discounted when on sale. */
    price: string;
    wasPrice?: string;
    addToBag: string;
    subscription?: {
      label: string;
      save: string;
      price: string;
      plans: string[];
      defaultPlan: number;
      perks: string[];
      singleLabel: string;
    };
  };
  intro: string;
  images: NoonImage[];
  bestFor: { title: string; note: string; items: NoonAccordionItem[] };
  effects: { icon: NoonImage; title: string; text: string }[];
  quotes: { background: string; text: string; author: string }[];
  science: { title: string; text: string };
  ingredients: { dot: string; icon: NoonImage; title: string; description: string }[];
  exploreScience: NoonLink;
  faq: { question: string; answer: string }[];
  pairs: { handle: string; href: string; image: NoonImage; title: string; tagline: string }[];
};
