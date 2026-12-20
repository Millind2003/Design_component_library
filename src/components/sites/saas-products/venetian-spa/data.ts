import type {
  FaqEntry,
  InstagramPost,
  ReviewCard,
  SensorySlide,
  SpaLocationInfo,
  VenetianPageId,
} from "./types";

export const VS_ASSETS = {
  logoWhite: "/sites/venetian-spa/images/site-logo.png",
  logoGold: "/sites/venetian-spa/images/site-logo-dark.png",
  crestIcon: "/sites/venetian-spa/images/home-open-icon.webp",
  stripeIcons: "/sites/venetian-spa/images/stripe-icons.webp",
  verticalIcons: "/sites/venetian-spa/images/vertical-icons.webp",
  canalBackdrop: "/sites/venetian-spa/images/home-open-bg.webp",
  watermarkV: "/sites/venetian-spa/images/large-icon-bg.webp",
  archStorefront: "/sites/venetian-spa/images/home-about-open-img.webp",
  heroVideo: "/sites/venetian-spa/videos/hero.mov",
  galleryPhotos: [
    "/sites/venetian-spa/images/home-gallary-01.webp",
    "/sites/venetian-spa/images/home-gallary-02.webp",
    "/sites/venetian-spa/images/home-gallary-03.webp",
    "/sites/venetian-spa/images/home-gallary-04.webp",
    "/sites/venetian-spa/images/home-gallary-05.webp",
  ],
  everyDetailPhotos: [
    "/sites/venetian-spa/images/home-up-img-01.webp",
    "/sites/venetian-spa/images/home-up-img-02.webp",
    "/sites/venetian-spa/images/home-up-img-03.webp",
    "/sites/venetian-spa/images/home-up-img-04.webp",
  ],
} as const;

export const FRESHA_BOOKING_URL =
  "https://www.fresha.com/providers/venetian-nail-spa-kildonan-place-ez93bpdj?share=true&pId=1318195&allOffer=true&menu=true";

export const LOOPZ_GIFT_URL =
  "https://my.loopz.io/gift-card/fd473c25-3a8f-4ae2-a6f9-a72d91910848?locale=en-CA";

export const NAV_LINKS: Array<{ id: VenetianPageId; label: string }> = [
  { id: "about", label: "About" },
  { id: "services", label: "Service & Drink" },
  { id: "headspa", label: "Headspa" },
  { id: "location", label: "Location" },
  { id: "gift-card", label: "Gift Card" },
];

export const SENSORY_SLIDES: SensorySlide[] = [
  {
    id: "nail-artistry",
    title: "NAIL ARTISTRY",
    targetPage: "about",
    image: "/sites/venetian-spa/images/home-slider-img-01.webp",
  },
  {
    id: "mani-pedi",
    title: "MANICURE & PEDICURE",
    targetPage: "services",
    image: "/sites/venetian-spa/images/home-slider-img-02.webp",
  },
  {
    id: "facials-headspa",
    title: "FACIALS & HEAD SPA",
    targetPage: "headspa",
    image: "/sites/venetian-spa/images/home-slider-img-03.webp",
  },
  {
    id: "bar",
    title: "BAR",
    targetPage: "services",
    image: "/sites/venetian-spa/images/home-slider-img-04.webp",
  },
];

export const IG_POSTS: InstagramPost[] = [
  {
    id: "ig-1",
    caption: "Signature shaken mocktails & espresso martinis crafted at the Venetian bar.",
    image: "/sites/venetian-spa/images/ig-01.webp",
    likes: "384",
    postedAt: "2 days ago",
  },
  {
    id: "ig-2",
    caption: "Ceremonial matcha latte served beside your gel manicure ritual.",
    image: "/sites/venetian-spa/images/ig-02.webp",
    likes: "412",
    postedAt: "5 days ago",
  },
  {
    id: "ig-3",
    caption: "Delicate pearl French tips and chrome line artistry fresh from St. Vital.",
    image: "/sites/venetian-spa/images/ig-03.webp",
    likes: "628",
    postedAt: "1 week ago",
  },
  {
    id: "ig-4",
    caption: "Thoughtful Venetian gift box wrapping ready for every special occasion.",
    image: "/sites/venetian-spa/images/ig-04.webp",
    likes: "291",
    postedAt: "1 week ago",
  },
  {
    id: "ig-5",
    caption: "Warm volcanic stone reflexology melting tension during our Signature Pedicure.",
    image: "/sites/venetian-spa/images/ig-05.webp",
    likes: "509",
    postedAt: "2 weeks ago",
  },
  {
    id: "ig-6",
    caption: "Soft neutral BIAB builder gel crafted with effortless precision.",
    image: "/sites/venetian-spa/images/ig-06.webp",
    likes: "347",
    postedAt: "2 weeks ago",
  },
  {
    id: "ig-7",
    caption: "Japanese Head Spa steam waterfall ritual at St. Vital Centre.",
    image: "/sites/venetian-spa/images/ig-07.webp",
    likes: "718",
    postedAt: "3 weeks ago",
  },
  {
    id: "ig-8",
    caption: "Champagne flutes and velvet crimson shellac for weekend group bookings.",
    image: "/sites/venetian-spa/images/ig-08.webp",
    likes: "445",
    postedAt: "3 weeks ago",
  },
];

export const TESTIMONIALS: ReviewCard[] = [
  {
    id: "isabella",
    author: "Isabella Torres",
    quote:
      "Impressed! Loved the dry ice foot bath—so cool. Friendly staff fit three of us in immediately. I’ll definitely return to try more pedicure options.",
    column: "left",
  },
  {
    id: "chloe",
    author: "Chloe Mitchell",
    quote:
      "Got a shellac pedicure and acrylic nails—perfectly done, quick, with high-quality products. The shop is clean, professional, and nicely designed. Will definitely return.",
    column: "right",
  },
  {
    id: "olivia",
    author: "Olivia Harper",
    quote:
      "Haven’t had my nails done in years, but the staff were amazing, friendly, and welcoming. I got exactly what I wanted and will definitely be back for their quick, kind services!",
    column: "left",
  },
  {
    id: "sophia",
    author: "Sophia Bennett",
    quote:
      "I wouldn’t go anywhere else. The staff are wonderful, the atmosphere is always welcoming, and they ensure the price is confirmed before beginning your service.",
    column: "right",
  },
];

export const SERVICE_FAQS: FaqEntry[] = [
  {
    id: "appt",
    question: "Do I need an appointment?",
    answer:
      "Walk-ins are always welcome. Appointments are recommended for specialty services or to secure your preferred time.",
  },
  {
    id: "specialty",
    question: "Which services require appointments?",
    answer:
      "Head Spa treatments, signature facial rituals, and multi-guest group celebrations should be reserved in advance so your suite is prepared.",
  },
  {
    id: "headspa-loc",
    question: "Where is Head Spa available?",
    answer:
      "The Venetian Head Spa sanctuary is exclusive to our St. Vital Centre location.",
  },
  {
    id: "duration",
    question: "How long should I expect my visit to take?",
    answer:
      "Service times vary depending on your selection. Estimated durations are listed within the service menu to help you plan your visit.",
  },
  {
    id: "pricing",
    question: "Are prices fixed?",
    answer:
      "Base service pricing is confirmed transparently with your technician before every appointment begins; custom length or intricate nail art is quoted upfront.",
  },
  {
    id: "art",
    question: "Do you offer design or custom nail work?",
    answer:
      "Yes — from minimalist French micro-tips to hand-painted editorial motifs, chrome glazing, and sculptural 3D accents.",
  },
  {
    id: "cancel",
    question: "What is your policy on cancellations and deposits?",
    answer:
      "We kindly ask for 24 hours notice for rescheduling or group adjustments so another guest may enjoy the suite.",
  },
  {
    id: "gift",
    question: "Do you offer gift cards?",
    answer:
      "Yes! Physical cards are available in-spa across Winnipeg and instant digital gift cards can be ordered or checked online via Loopz.",
  },
  {
    id: "concern",
    question: "What if I have a concern with my service?",
    answer:
      "Let your salon host know right away — complimentary enhancement repairs are honored within our 5-day care guarantee.",
  },
  {
    id: "groups",
    question: "Is your facility suitable for groups?",
    answer:
      "Yes! Bridal showers, birthdays, and team outings can reserve contiguous suites with dedicated cocktail bar service.",
  },
];

export const LOCATIONS: SpaLocationInfo[] = [
  {
    id: "st-vital",
    name: "ST. VITAL CENTRE",
    address: "18 - 1225 St. Mary’s Road, Winnipeg, MB R2M 5E5",
    phone: "(204) 254-6868",
    email: "stvital@venetianspa.ca",
    hours: ["Mon–Fri: 10am – 9pm", "Sat: 10am – 6pm", "Sun: 11am – 6pm"],
    image: "/sites/venetian-spa/images/locations-grid-image-01-02.webp",
    note: "Home of The Venetian Head Spa",
  },
  {
    id: "polo-park",
    name: "CF POLO PARK",
    address: "L131G - 1485 Portage Avenue, Winnipeg, MB R3G 0W4",
    phone: "(204) 774-6868",
    email: "polo@venetianspa.ca",
    hours: ["Mon–Fri: 10am – 9pm", "Sat: 10am – 7pm", "Sun: 11am – 6pm"],
    image: "/sites/venetian-spa/images/location-img-cfpolopark.webp",
  },
  {
    id: "kildonan",
    name: "KILDONAN PLACE",
    address: "T42 - 1555 Regent Avenue, Winnipeg, MB R2C 4J2",
    phone: "(204) 669-6868",
    email: "kildonan@venetianspa.ca",
    hours: ["Mon–Fri: 10am – 8pm", "Sat: 10am – 6pm", "Sun: 11am – 6pm"],
    image: "/sites/venetian-spa/images/location-img-kildonanplace.webp",
  },
];

export const GIFT_TIERS = [
  { spend: "$1,500+", bonus: "10% Bonus Value" },
  { spend: "$3,000+", bonus: "12% Bonus Value" },
  { spend: "$5,000+", bonus: "15% Bonus Value" },
  { spend: "$10,000+", bonus: "18% Bonus Value" },
] as const;

export const HEADSPA_RITUALS = [
  {
    id: "scalp-health",
    title: "SCALP HEALTH",
    copy: "Micro-camera analysis, detoxifying botanical exfoliation, and mineral-rich cleansing.",
    image: "/sites/venetian-spa/images/headspa-up-img-01.webp",
  },
  {
    id: "tension-relief",
    title: "TENSION RELIEF",
    copy: "Rhythmic acupressure across scalp, neck, and shoulders to dissolve held stress.",
    image: "/sites/venetian-spa/images/headspa-up-img-02.webp",
  },
  {
    id: "deep-relax",
    title: "DEEP RELAXATION",
    copy: "Warm copper waterfall halogen arch and herbal misting for deep sensory restoration.",
    image: "/sites/venetian-spa/images/headspa-up-img-03.webp",
  },
  {
    id: "silky-finish",
    title: "BOTANICAL FINISH",
    copy: "Deep silk amino conditioning mask followed by a serene blowout finish.",
    image: "/sites/venetian-spa/images/headspa-up-img-04.webp",
  },
] as const;
