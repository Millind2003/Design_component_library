/**
 * noon.world content — extracted from the rendered storefront
 * (home, Science, Ethos, Herbal Index, FAQ, Shop All, Holiday Shop, the three
 * gummy PDPs and the Discovery Kit). Generated; edit the extractor, not this.
 */
import type {
  NoonBanner,
  NoonCartEmpty,
  NoonCollection,
  NoonContentPage,
  NoonFaqGroup,
  NoonFooter,
  NoonHerbalIndex,
  NoonHome,
  NoonLink,
  NoonProduct,
  NoonSignup,
} from "./types";

export const banner: NoonBanner = {
  text: "Free US Shipping over $50 · Free International Shipping over $175 · Subscribe & Save 20%",
  background: "#2e2e2d",
  color: "#ffffff",
  speed: "12s"
};

export const menu: NoonLink[] = [
  {
    label: "Holiday Shop",
    href: "/collections/holiday-shop",
    highlight: true
  },
  {
    label: "Shop All",
    href: "/collections/all"
  },
  {
    label: "The Science",
    href: "/pages/science"
  },
  {
    label: "Our Ethos",
    href: "/pages/ethos"
  },
  {
    label: "Herbal Index",
    href: "/pages/herbal-index"
  },
  {
    label: "Find Us",
    href: "/pages/locations"
  }
];

export const mobileMenu: NoonLink[] = [
  {
    label: "Holiday Shop",
    href: "/collections/holiday-shop",
    highlight: true
  },
  {
    label: "Home",
    href: "/"
  },
  {
    label: "Shop All",
    href: "/collections/all"
  },
  {
    label: "The Science",
    href: "/pages/science"
  },
  {
    label: "Our Ethos",
    href: "/pages/ethos"
  },
  {
    label: "Herbal Index",
    href: "/pages/herbal-index"
  },
  {
    label: "Account",
    href: "/account"
  },
  {
    label: "Find Us",
    href: "/pages/locations"
  }
];

export const footer: NoonFooter = {
  newsletterCopy: "Join the movement for your best mind & mood. New product launches, neuroscience tips, and exclusive events delivered straight to your inbox.",
  emailPlaceholder: "Type your email",
  columns: [
    [
      {
        href: "/collections/all",
        label: "Shop All"
      },
      {
        href: "/pages/science",
        label: "The Science"
      },
      {
        href: "/pages/ethos",
        label: "Our Ethos"
      },
      {
        href: "/pages/herbal-index",
        label: "Herbal Index"
      }
    ],
    [
      {
        href: "/pages/faq",
        label: "FAQs"
      },
      {
        href: "/policies/shipping-policy",
        label: "Shipping & Returns"
      },
      {
        href: "/policies/terms-of-service",
        label: "Terms & Conditions"
      },
      {
        href: "/pages/locations",
        label: "Find Us"
      }
    ],
    [
      {
        href: "/blogs/news",
        label: "Headspace™"
      },
      {
        href: "mailto:wholesale@noon.world",
        label: "Wholesale"
      },
      {
        href: "https://noonworldt1.superfiliate.com/portal/sign-up",
        label: "Affiliates"
      },
      {
        href: "mailto:hello@noon.world",
        label: "Contact Us"
      }
    ]
  ],
  privacy: {
    label: "Privacy & Cookies Policy",
    href: "/policies/privacy-policy"
  },
  accessibility: {
    label: "Accessibility Statement",
    href: "/pages/accessibility"
  },
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/itsnoon.world",
      icon: "/sites/noon/icons/instagram.svg"
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@noon.world",
      icon: "/sites/noon/icons/tiktok.svg"
    }
  ],
  disclaimer: "*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.",
  copyright: "NOON WORLD © 2026 All Rights Reserved",
  mobileCopyright: "© 2026 All Rights Reserved",
  symbol: {
    src: "/sites/noon/symbol.png",
    alt: "",
    width: 330,
    height: 360
  },
  wordmark: {
    src: "/sites/noon/icons/noon-world-footer.svg",
    alt: "NOON",
    width: 1359,
    height: 159
  },
  wordmarkVertical: {
    src: "/sites/noon/icons/noon-world-footer-vertical.svg",
    alt: "NOON",
    width: 359,
    height: 183
  },
  backToTop: "Back to Top"
};

export const signup: NoonSignup = {
  pill: "Join the NOON CLUB · SAVE 30%",
  logo: {
    src: "/sites/noon/signup-logo.webp",
    alt: "NOON",
    width: 600,
    height: 305
  },
  image: "/sites/noon/signup-image.webp",
  interests: {
    title: "Tell us what’s top of mind and get 30% off site wide",
    choices: [
      "More Energy",
      "Sharper Focus",
      "Less Stress",
      "Deeper Sleep"
    ],
    skip: "I’ll skip thanks"
  },
  contact: {
    title: [
      "Join the club for insider",
      "access to the latest drops, events, neuroscience & more."
    ],
    placeholder: "Your email address",
    submit: "Get Your Code"
  },
  success: {
    title: "Welcome to the movement for your best mind & mood.",
    message: "Check your inbox for your 30% off code.",
    button: "Back to Site"
  }
};

export const cartEmpty: NoonCartEmpty = {
  title: "Your Bag",
  copy: "Your bag is empty, but here are some nice ideas to start",
  recommendations: [
    {
      href: "/products/focusgummy",
      image: {
        src: "/sites/noon/noon-focus-bottle.webp",
        alt: "NOON Focus Gummy",
        width: 300,
        height: 349
      }
    },
    {
      href: "/products/sleepgummy",
      image: {
        src: "/sites/noon/noon-sleep-bottle.webp",
        alt: "NOON Sleep Gummy",
        width: 300,
        height: 349
      }
    },
    {
      href: "/products/thediscoverykit",
      image: {
        src: "/sites/noon/shop/family-kit.webp",
        alt: "The Discovery Kit",
        width: 300,
        height: 350
      }
    }
  ],
  cta: {
    label: "Start Shopping",
    href: "/collections/all"
  }
};

export const home: NoonHome = {
  hero: {
    tint: "#eeeeea",
    mobileImage: "/sites/noon/holiday-header-mobile.webp",
    desktopImage: "/sites/noon/holiday-header-desktop.webp",
    color: "#eeeeea",
    title: "The Holiday Shop is Open",
    description: "Save up to 35% on your favorite products. Shop the world's best gummies made by neuroscientists for mental clarity, elevated calm and restorative sleep.",
    primary: {
      label: "Shop Holiday Bundles",
      href: "/collections/holiday-shop"
    },
    secondary: {
      label: "How it Works",
      href: "/pages/science"
    }
  },
  trust: [
    {
      label: "5000+ Happy Customers",
      stars: true
    },
    {
      label: "MADE BY NEUROSCIENTISTS & FUNCTIONAL HEALTH DOCTORS"
    },
    {
      label: "CLINICALLY-STUDIED BIOACTIVES"
    },
    {
      label: "THIRD PARTY TESTED"
    },
    {
      label: "ZERO SUGAR"
    }
  ],
  statement: {
    icon: {
      src: "/sites/noon/icons/gummy-inner.svg",
      alt: "",
      width: 100,
      height: 50
    },
    text: "Cognitive tools designed for the next generation of creative minds"
  },
  products: [
    {
      handle: "focusgummy",
      href: "/products/focusgummy",
      image: {
        src: "/sites/noon/noon-focus-bottle.webp",
        alt: "NOON Focus Gummy",
        width: 1200,
        height: 1395
      },
      rating: 4.9,
      reviews: 21,
      title: "NOON Focus Gummy",
      price: "From $30.40 / mo",
      tagline: "For Clean, Energized Productivity*"
    },
    {
      handle: "chillgummy",
      href: "/products/chillgummy",
      image: {
        src: "/sites/noon/noon-chill-bottle.webp",
        alt: "NOON Chill Gummy",
        width: 1200,
        height: 1395
      },
      rating: 4.55,
      reviews: 22,
      title: "NOON Chill Gummy",
      price: "From $30.40 / mo",
      tagline: "For Happy Calm & Less Stress*"
    },
    {
      handle: "sleepgummy",
      href: "/products/sleepgummy",
      image: {
        src: "/sites/noon/noon-sleep-bottle.webp",
        alt: "NOON Sleep Gummy",
        width: 1200,
        height: 1395
      },
      rating: 4.74,
      reviews: 35,
      title: "NOON Sleep Gummy",
      price: "From $30.40 / mo",
      tagline: "For Deep & Rejuvenating ZZs*"
    }
  ],
  mindStatement: {
    before: "Your ",
    underlined: "mind",
    after: " works as hard as your body. We made the spark to keep it going."
  },
  science: {
    text: "A new era of cognition made by a team of neuroscientists harnessing plant technology and modern bioscience into powerful delights.",
    cta: {
      href: "/pages/science",
      label: "Our Science"
    },
    image: {
      src: "/sites/noon/pdp-science-image.webp",
      alt: "",
      width: 820,
      height: 680
    },
    desktopImage: "/sites/noon/noon-science.webp"
  },
  ethos: {
    splash: {
      src: "/sites/noon/ethos-splash.webp",
      alt: "",
      width: 1600,
      height: 1986
    },
    gummy: {
      src: "/sites/noon/noon-hand-holding-gummy.webp",
      alt: "",
      width: 1600,
      height: 1293
    },
    cta: {
      href: "/pages/ethos",
      label: "Our Ethos"
    }
  },
  promoStatement: "Tap into your best state of mind with us.",
  promo: {
    image: {
      src: "/sites/noon/promo-sleep.webp",
      alt: "",
      width: 2400,
      height: 2999
    },
    sub: "Starting at $30.40 a month. Cancel anytime.",
    cta: {
      label: "Shop The System",
      href: "/collections/all"
    }
  },
  press: [
    {
      src: "/sites/noon/press/vogue.png",
      alt: "",
      width: 151,
      height: 40,
      displayWidth: 151
    },
    {
      src: "/sites/noon/press/elle.png",
      alt: "",
      width: 97,
      height: 40,
      displayWidth: 97
    },
    {
      src: "/sites/noon/press/wallpaper.png",
      alt: "",
      width: 177,
      height: 40,
      displayWidth: 177
    },
    {
      src: "/sites/noon/press/hunger.png",
      alt: "",
      width: 169,
      height: 40,
      displayWidth: 169
    },
    {
      src: "/sites/noon/press/bazaar.png",
      alt: "",
      width: 143,
      height: 40,
      displayWidth: 143
    },
    {
      src: "/sites/noon/press/vanity-fair.png",
      alt: "",
      width: 184,
      height: 40,
      displayWidth: 184
    },
    {
      src: "/sites/noon/press/marie-claire.png",
      alt: "",
      width: 227,
      height: 40,
      displayWidth: 227
    }
  ]
};

export const sciencePage: NoonContentPage = {
  title: "The Science",
  description: "Good science feels like magic, and we're here to share that with the world.",
  background: "linear-gradient(to bottom, #fff calc(100% - 600px), #b2afab)",
  blocks: [
    {
      kind: "text-image",
      heading: "h1",
      variant: "hero",
      title: "Good science feels like magic, and we’re here to share that with the world",
      bodyHtml: "We’ve done the hard work to find clinically-studied ingredients and novel technologies so you can enjoy clean, natural and high efficacy products. Neuroscience-backed formulas you can feel that support your balance.",
      image: {
        src: "/sites/noon/science/mashrooms.webp",
        alt: "Good science feels like magic, and we’re here to share that with the world",
        width: 1400,
        height: 1377
      }
    },
    {
      kind: "science-cards",
      items: [
        {
          image: {
            src: "/sites/noon/science/mushrooms.webp",
            alt: "",
            width: 900,
            height: 900
          },
          title: "Transparency"
        },
        {
          image: {
            src: "/sites/noon/science/efficacy.webp",
            alt: "",
            width: 900,
            height: 1378
          },
          title: "Scientific Efficacy"
        },
        {
          image: {
            src: "/sites/noon/science/clean-ingredients.webp",
            alt: "",
            width: 900,
            height: 1382
          },
          title: "Clean Ingredients"
        },
        {
          image: {
            src: "/sites/noon/science/choco-duo-5.webp",
            alt: "",
            width: 900,
            height: 1125
          },
          title: "Maximum effect"
        }
      ]
    },
    {
      kind: "scientists",
      intro: "Neuroscience meets nature. Our scientific leadership team combines expertise in cutting-edge research with the therapeutic power of plants.",
      people: [
        {
          image: {
            src: "/sites/noon/science/dr-christine-wong.webp",
            alt: "Dr. Christine Wong, PhD",
            width: 460,
            height: 452
          },
          name: "Dr. Christine Wong, PhD",
          description: "A published neuroscientist, prestigiously awarded by the Natural Sciences and Engineering Research Council, with over a decade of experience in Molecular, Cellular & Behavioral Neuroscience. She is on a mission to empower all people along their personal health journey, through creating accessible tools for the mind."
        }
      ]
    },
    {
      kind: "faq-split",
      title: "Proprietary formulas made by Neuroscientists and Clinical Doctors",
      description: "Each formula is crafted with care by our Neuroscience & Clinical Formulation team with clinically-tested ingredients and informed by centuries of herbal tradition. We have a rigorous method to create each product, founded on key principles that guide our designs.",
      items: [
        {
          summary: "Backed by Human Clinical Studies",
          open: true,
          html: "<p>Every ingredient and potential bioactive pairings have at least one human-based clinical study behind them. This means we know these herbs work on people!</p>"
        },
        {
          summary: "Made for Maximum Value & Effect",
          open: true,
          html: "<p>We use highly concentrated 10:1 herbal extracts in our gummies, paired with the most powerful and effective combinations in modern medicine. We’ve screened thousands of herbal bioactive components to uncover the most powerful plant and mushroom synergies -- so you feel more, with less.</p>"
        },
        {
          summary: "For Immediate and Longterm Effects",
          open: true,
          html: "<p>Each NOON product is designed for both immediate and long-term benefits. So you can feel the direct effects of the herbs, while also having longterm benefits after consistent repeat usage. We categorize ingredients by their action speed: Fast-acting (within 20 minutes to 5 hours); Medium-action (1 to 3 weeks); Long-action (4 to 12 weeks)​.</p>"
        }
      ]
    },
    {
      kind: "hero-image",
      image: {
        src: "/sites/noon/science/gummies.webp",
        alt: "",
        width: 2400,
        height: 1086
      }
    },
    {
      kind: "faq-split",
      title: "Innovative dual-layer gummies that work better, faster and longer",
      description: "Not all gummy supplements are made equal, and we canvased the world to find the best technology to ensure you get the maximum effect. Our innovative dual-layer gummy technology is designed to keep our proprietary formulas of bioactive ingredients as potent as possible.",
      figures: [
        {
          image: {
            src: "/sites/noon/science/gummy-outer.svg",
            alt: "Outer Protective Layer from environmental degradation",
            width: 150,
            height: 150
          },
          caption: "Outer Protective Layer from environmental degradation"
        },
        {
          image: {
            src: "/sites/noon/science/gummy-inner.svg",
            alt: "Outer Protective Layer from environmental degradation",
            width: 150,
            height: 150
          },
          caption: "Outer Protective Layer from environmental degradation"
        }
      ],
      items: [
        {
          summary: "Outer Protective Layer",
          open: true,
          html: "<p>The outer layer of the gummy protects the inner bioactive ingredients, keeping them stable and ensuring they deliver the maximum benefit when consumed.</p>"
        },
        {
          summary: "Enhanced Bioavailability",
          open: true,
          html: "<p>Our dual-layer technology also enhances the bioavailability of key ingredients. This means that more of what you consume reaches your bloodstream, offering quicker results. The technology allows for greater absorption in your mouth, bypassing the digestive system for faster effects.</p>"
        },
        {
          summary: "Quick-Release Effects with Extended Benefits",
          open: true,
          html: "<p>The intention behind our beautiful, dual-layer design is to create a delightful reward, so that it’s even easier to make your favorite habits into consistent, daily events. Cue → Action → Reward → Repeat. Encouraging habit loops like this supports creating sustainable, lasting changes to help you feel good.</p>"
        }
      ]
    },
    {
      kind: "hero-image",
      image: {
        src: "/sites/noon/science/matcha-gummie.webp",
        alt: "",
        width: 2400,
        height: 1086
      }
    },
    {
      kind: "faq-split",
      title: "Committing to the highest standards in formulation, testing and production",
      description: "We back up every product with scientific research and rigorous testing to ensure that you can trust the quality and efficacy of NOON products. We hold by our commitment to engage in sustainable practices for sourcing and manufacturing.",
      items: [
        {
          summary: "Multi-step Clinical Research Methodology",
          open: true,
          html: "<p>Each formulation is created with a rigorous and thorough deep-dive into clinical studies per ingredient and also by cognitive outcome. Dr. Christine Wong has combed through hundreds of studies and thousands of bioactive interactions to determine the safest and most effective combination of herbs. Each ingredient is backed by at least one human-based study for efficacy.</p>"
        },
        {
          summary: "Good Manufacturing Practices (GMP)",
          open: true,
          html: "<p>All our gummies and chocolates are made in GMP-certified facilities, ensuring the highest quality in every batch. All of our facilities are also FDA-registered for controlled storage and distribution.</p>"
        },
        {
          summary: "Alpha, Beta and Third Party Testing",
          open: true,
          html: "<p>Throughout the formulation process, we do multiple rounds of testing to adjust the formula for effectiveness, taste, texture and experience before they get into your hands. Every product undergoes multiple stages of consumer testing to improve our formulas and third-party testing to check for purity and safety​.</p>"
        }
      ]
    }
  ]
};

export const ethosPage: NoonContentPage = {
  title: "Our Ethos",
  description: "Pioneering the future of your best mind & mood through the power of plants.",
  blocks: [
    {
      kind: "text-image",
      heading: "h1",
      title: "Pioneering the future of your best mind & mood through the power of plants",
      bodyHtml: "We’re a next-gen cognitive wellness company on a mission to help people reach their fullest potential by nurturing their greatest asset– the mind. By melding the power of neuroscience with plant science, we’re creating tools to help you tune into your best state of mind.",
      image: {
        src: "/sites/noon/ethos/chill-editorial.webp",
        alt: "Pioneering the future of your best mind & mood through the power of plants",
        width: 1400,
        height: 1377
      }
    },
    {
      kind: "hero-image",
      image: {
        src: "/sites/noon/ethos/focus-gummies-in-hand.webp",
        alt: "",
        width: 2400,
        height: 1284
      }
    },
    {
      kind: "text-image",
      heading: "h2",
      variant: "flip",
      title: "We believe in creating small moments of care to tend the mind-body axis",
      bodyHtml: "Your mind is the most powerful part of your body. It is the control center for your whole body, helping you manage stress, emotions and hormones. Our products are ‘cognitive tuners’ to help you feel more deeply, stay connected to the present and have clear thoughts. We believe in small and repeatable rituals to make everyday feel amazing.",
      image: {
        src: "/sites/noon/ethos/small-moments-of-care.webp",
        alt: "We believe in creating small moments of care to tend the mind-body axis",
        width: 1400,
        height: 1377
      }
    },
    {
      kind: "text-image",
      heading: "h2",
      title: "Designing beautiful products that help you build joyful, consistent habits",
      bodyHtml: "We believe that aesthetics are more than just a visual treat—they are drivers for behavioral change. Neuroscience shows that people are drawn to beautiful, functional designs that engage the mind and support new habits. Our products are expertly crafted to turn everyday routines into joyful rituals, helping you stay consistent with your wellness goals. Through our engaging, sensory products and experiences, we make wellness a seamless part of your life.",
      image: {
        src: "/sites/noon/ethos/gummy-texture.webp",
        alt: "Designing beautiful products that help you build joyful, consistent habits",
        width: 1400,
        height: 1377
      }
    },
    {
      kind: "text-image",
      heading: "h2",
      variant: "flip",
      title: "Proudly transforming 8,000 years of plant science into small, bite-sized delights",
      bodyHtml: "NOON was born out our personal experiences of burnout and a return to our roots to find natural and holistic ways to improve our wellbeing.<br> <br> We’re proud to transform the strength of 8,000 years of ancient herbal wisdom into fun, tasty products that actually work. Bringing the best of East and West, beauty and science all together in the form of delights.<br> <br> — Jane & Christine",
      image: {
        src: "/sites/noon/ethos/ethos-image.webp",
        alt: "Proudly transforming 8,000 years of plant science into small, bite-sized delights",
        width: 1400,
        height: 1377
      }
    }
  ]
};

export const herbalIndex: NoonHerbalIndex = {
  title: "A whole world of mushrooms, adaptogens and nootropics that work better, together.",
  cover: {
    src: "/sites/noon/science/mushrooms.webp",
    alt: "",
    width: 2800,
    height: 2800
  },
  bestForLabel: "Best For",
  herbs: [
    {
      number: "[01]",
      color: "#8d7945",
      icon: {
        src: "/sites/noon/herbs/american-ginseng.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "American Ginseng",
      latin: "Panax quinquefolius",
      description: "This powerful root enhances cognitive performance by improving memory and neuroplasticity (your brain’s ability to adapt), reaction time, and combating stress to support mental clarity. It can also provide a gentle boost of energy by stimulating metabolism and combating fatigue without the jitters associated with harsh stimulants.",
      bestFor: "Energy, Memory, Stress, Mental Clarity",
      back: [
        {
          label: "Origins",
          text: "Native to the Appalachian Mountains and Eastern Canada, revered in both Native American and traditional Chinese medicine."
        },
        {
          label: "Why We Use It",
          text: "The primary active compounds of American Ginseng are called ginsenosides. Ginsenosides support your nervous system by protecting and promoting the growth of brain cells. These bioactives also help calm the body’s stress response by tuning down overactivity in your HPA axis (your stress system) for greater emotional balance."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/20676609/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/12895687/"
            },
            {
              label: "Study 3",
              href: "https://onlinelibrary.wiley.com/doi/10.1155/2022/9299574"
            }
          ]
        },
        {
          label: "Used In",
          text: "In the Zone & Matcha Chocolate Delights"
        }
      ]
    },
    {
      number: "[02]",
      color: "#7e5a65",
      icon: {
        src: "/sites/noon/herbs/ashwagandha-root.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Ashwagandha",
      latin: "Withania somnifera",
      description: "It enhances cognitive function and reduces stress while promoting better sleep quality by lowering cortisol levels and supporting the parasympathetic nervous system, ultimately protecting the brain and aiding in its rejuvenation. This powerful herb may also sharpen memory, while keeping your mind clear and focused.",
      bestFor: "Memory, Neuroprotection, Stress, Relaxation",
      back: [
        {
          label: "Origins",
          text: "Used for centuries in Ayurvedic medicine, the native Indian plant is now grown worldwide, such as Australia, Africa, & more."
        },
        {
          label: "Why We Use It",
          text: "The heart of Ashwagandha’s efficacy comes from compounds called glycowithanolides and withaferin A, which contribute to its stress-reducing and cognitive-enhancing properties. It improves sleep quality by promoting relaxation, reducing cortisol levels, and refreshing our circadian rhythm for better sleep patterns."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/28471731/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/31517876/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/31728244/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Chill & Sleep"
        }
      ]
    },
    {
      number: "[03]",
      color: "#473220",
      icon: {
        src: "/sites/noon/herbs/cacao-seed-extract.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Cacao Seed",
      latin: "Theobroma cacao",
      description: "Rich in antioxidants and compounds like theobromine that support brain health. Cacao’s main bioactive component, theobromine, provides a gentle energy boost while improving focus, alertness and cognitive function. Cacao is abundant in natural bioactives that boost blood flow, vitality, and mood by enhancing serotonin and dopamine.",
      bestFor: "Energy, Alertness, Mood",
      back: [
        {
          label: "Origins",
          text: "Originating from the Amazon rainforest and Central and South America, Cacao was considered sacred in Mayan culture and was so valuable, they were considered “gold” currency in Mesoamerica."
        },
        {
          label: "Why We Use It",
          text: "It’s rich in antioxidant flavonoids that improve blood flow to the brain, while protecting against environmental stressors. Phenylethylamine and anandamide (also known as the “bliss molecule”) in cacao enhance mood and attention by increasing serotonin and dopamine levels, reducing stress, and supporting overall vitality."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/33722594/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/38285609/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/15549276/"
            }
          ]
        },
        {
          label: "Used In",
          text: "In the Zone & Matcha Chocolate Delights"
        }
      ]
    },
    {
      number: "[04]",
      color: "#d2b126",
      icon: {
        src: "/sites/noon/herbs/calendula.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Calendula",
      latin: "Calendula officinalis",
      description: "Also known as marigold, this flower alleviates physical fatigue and tension, especially in the digestive system. This adaptogenic herb has long been treasured for its ability to ease tension and its pain-relieving qualities, with its powerful antioxidant and anti-inflammatory properties that support holistic wellness.",
      bestFor: "Balance, Neuroprotection, Immunity",
      back: [
        {
          label: "Origins",
          text: "Native to the Mediterranean, calendula has been cultivated since the 3rd Century BC, spreading worldwide as a medicinal herb."
        },
        {
          label: "Why We Use It",
          text: "Packed with phenolic, flavonoid, and terpene compounds, this plant offers strong antimicrobial properties. These compounds help combat inflammation and promote healing, aiding the body in restoring and maintaining homeostatic balance."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/37111369/"
            },
            {
              label: "Study 2",
              href: "https://www.sciencedirect.com/science/article/pii/S2667142524001003"
            },
            {
              label: "Study 3",
              href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5937015"
            }
          ]
        },
        {
          label: "Used In",
          text: "In the Zone & Matcha Chocolate Delights"
        }
      ]
    },
    {
      number: "[05]",
      color: "#473220",
      icon: {
        src: "/sites/noon/herbs/chaga-mushroom.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Chaga Mushroom",
      latin: "Inonotus obliquus",
      description: "Chaga has been consumed for years for its health promoting benefits. Traditionally brewed into tea to promote longevity and well-being for its immune-boosting and anti-inflammatory properties that help fight against infections and cleanse the body.",
      bestFor: "Stress, Immunity, Well-being",
      back: [
        {
          label: "Origins",
          text: "Found on birch trees in Eastern Europe and North America. A staple used in Russian folk and American Aboriginal medicine."
        },
        {
          label: "Why We Use It",
          text: "Lesser known is its energizing properties–gaining popularity in Finland as a coffee substitute in the past. Its polysaccharide content may help increase exercise endurance. Its triterpenoids, such as inotodiol, and lignin derivatives also have properties that fight against tumor cells."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/19593179/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/26483209/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/27912875/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Chill"
        }
      ]
    },
    {
      number: "[06]",
      color: "#d2b126",
      icon: {
        src: "/sites/noon/herbs/chamomile-leaf.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Chamomile",
      latin: "Matricaria chamomilla",
      description: "Chamomile, an ancient herbal medicine, offers powerful healing properties. This versatile herb reduces inflammation, soothes digestive issues, eases stress and anxiety, promotes sleep, and supports immune health through its rich antioxidant compounds that calm both body and mind.",
      bestFor: "Stress, Anxiety, Relaxation, Inflammation",
      back: [
        {
          label: "Origins",
          text: "Cherished across Asia and Europe, considered a sacred herb for its medicinal properties for centuries in Ancient Egypt and Rome."
        },
        {
          label: "Why We Use It",
          text: "Being rich in the flavonoid apigenin, Chamomile supports a restful state of mind by enhancing the sedating effects of GABA. It also promotes healthy blood sugar levels and helps calm inflammation, making it a perfect addition to your wellness routine for a tranquil and balanced life, free from restlessness and irritability"
        },
        {
          label: "Used In",
          text: "Sleep"
        }
      ]
    },
    {
      number: "[07]",
      color: "#d2727b",
      icon: {
        src: "/sites/noon/herbs/cordyceps-mushroom.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Cordyceps Mushroom",
      latin: "Cordyceps sinensis / militaris",
      description: "Traditionally used to raise stamina and combat fatigue, boosting mental and physical endurance. This powerful mushroom supports improved blood flow and oxygen levels, enriching athletic performance and endurance. In addition, cordyceps may potentially support kidney health, heart function, and aid in managing diabetes.",
      bestFor: "Energy, Endurance, Blood Flow, Neuroprotection",
      back: [
        {
          label: "Origins",
          text: "Originating from the Himalayas, used in traditional Chinese medicine since the 15th century, it is also known as Himalayan gold."
        },
        {
          label: "Why We Use It",
          text: "Cordyceps powerfully supports cellular energy through its rich content in adenosine, boosting ATP production. Its neuroprotective compounds including cordycepin, ergosterol, and polysaccharides help defend against oxidative stress, promoting overall brain and metabolic health, while defending against neurodegeneration."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/20804368/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/38501161/"
            },
            {
              label: "Study 3",
              href: "https://www.mdpi.com/2072-6643/16/1/102"
            }
          ]
        },
        {
          label: "Used In",
          text: "Focus"
        }
      ]
    },
    {
      number: "[08]",
      color: "#a9b1db",
      icon: {
        src: "/sites/noon/herbs/echinacea-purpe-angustifolia.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Echinacea",
      latin: "Echinacea Angustifolia and Purpurea",
      description: "Echinacea is an adaptogenic herb celebrated for its immune-boosting properties. It’s a go-to immunity shield for quicker recovery and better defense against seasonal bugs and stress. Not only does it help you bounce back faster when you’re feeling under the weather, it also supports your body in managing stress and anxiety.",
      bestFor: "Immunity, Stress, Anxiety, Neuroprotection",
      back: [
        {
          label: "Origins",
          text: "Native to North America, thriving in prairies and open wooded areas, it is commonly used in Native American medicine."
        },
        {
          label: "Why We Use It",
          text: "Echinacea is rich in neuroprotective antioxidants, particularly luteolin, which helps combat fatigue and enhance resilience. Luteolin plays a crucial role in safeguarding brain cells from oxidative stress and inflammation, ultimately promoting improved cognitive function and overall mental clarity."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/34217960/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/34217960/"
            },
            {
              label: "Study 3",
              href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3205674/"
            }
          ]
        },
        {
          label: "Used In",
          text: "In the Zone & Matcha Chocolate Delights"
        }
      ]
    },
    {
      number: "[09]",
      color: "#c2c2c2",
      icon: {
        src: "/sites/noon/herbs/gaba.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "GABA",
      latin: "Y-aminobutyric acid",
      description: "GABA (gamma-aminobutyric acid) is an essential neurotransmitter (natural chemical brain signal) in the brain known for its soothing effects. GABA is the calming neurotransmitter that fosters relaxation and helps you manage stress and anxiety. It’s like the mute button for overactive brain cells.",
      bestFor: "Relaxation, Sleep, Stress, Anxiety",
      back: [
        {
          label: "Origins",
          text: "Chemical signals found in the brain, also naturally found in teas like green, black, and oolong tea and in fermented foods."
        },
        {
          label: "Why We Use It",
          text: "By reducing neural excitability, GABA quiets the mind, helping you regain balance and find tranquility. Not only alleviating anxiety, it also supports enhanced focus and cognitive function by hushing racing thoughts. GABA can also promote restful sleep, allowing you to recharge more effectively and wake up feeling refreshed."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://doi.org/10.1007/s10068-016-0076-9"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/29856155/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/16971751/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Chill & Sleep"
        }
      ]
    },
    {
      number: "[10]",
      color: "#d2727b",
      icon: {
        src: "/sites/noon/herbs/goji-berry.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Goji Berry",
      latin: "Lycium barbarum",
      description: "Traditionally used to boost longevity and vitality, goji berries are best known for its rich antioxidant properties that support immune function, skin health, and protection against chronic diseases. Goji berries also have cognitive-boosting benefits, enhancing memory, improving neuron function, and reducing inflammation.",
      bestFor: "Immunity, Neuroprotection, Energy, Memory",
      back: [
        {
          label: "Origins",
          text: "Consumed for its medicinal properties for 2000+ years in China, also a common ingredient in Asian soups and teas for generations."
        },
        {
          label: "Why We Use It",
          text: "Antioxidants like zeaxanthin and carotenoid help protect the brain from oxidative damage that occur from immune responses or environmental factors like pollution and poor diet. Also packed with vitamins and minerals like Vitamin A, C, and iron, supporting energy and focus for your brain, helping you power through your day."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/18447631/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/21169874/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/30728882/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Focus"
        }
      ]
    },
    {
      number: "[11]",
      color: "#c9c98d",
      icon: {
        src: "/sites/noon/herbs/green-tea-leaf.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Green Tea Leaf",
      latin: "Camellia sinensis",
      description: "Green tea is known as the ultimate defender against free-radicals because of its high antioxidant content. The antioxidant flavonoids also boost metabolism, helping unlock the energy and vitamins and minerals from food. Rich in bioactives that support cognition including alertness, memory, and focus.",
      bestFor: "Energy, Memory, Neuroprotection, Metabolism",
      back: [
        {
          label: "Origins",
          text: "Originates from tea plant leaves, which has been cultivated and consumed in China, Japan, and India for nearly 3000 years."
        },
        {
          label: "Why We Use It",
          text: "It has high levels of catechins and epigallocatechin gallate (EGCG) that not only protect against oxidative stress and inflammation, they can also enhance cognitive function like memory, learning, focus and alertness. EGCG can also cross directly into the brain to protect against damage that can occur from stress and aging."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/22929964/"
            },
            {
              label: "Study 2",
              href: "https://www.sciencedirect.com/science/article/abs/pii/S0944711317300867"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/21303262/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Matcha Chocolate Delights & Focus"
        }
      ]
    },
    {
      number: "[12]",
      color: "#c2c2c2",
      icon: {
        src: "/sites/noon/herbs/l-theanine.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "L-Theanine",
      latin: "L-Theanine",
      description: "Is a naturally occurring amino acid analogue most commonly found in tea, that can reduce stress and anxiety, while enhancing cognitive performance in attention, reaction time, executive function and memory. Greater doses of L-theanine can also support relaxation and improve sleep quality.",
      bestFor: "Stress, Anxiety, Attention, Memory",
      back: [
        {
          label: "Origins",
          text: "Naturally found in teas and mushrooms, L-theanine was first discovered in green tea in 1949 and isolated in Japan."
        },
        {
          label: "Why We Use It",
          text: "L-theanine works in harmony with natural caffeine in Green Tea for increased focus and sustained energy, without the jitters you get with caffeine alone. It promotes a calm, focused state of mind by encouraging alpha brainwave activity. Higher L-theanine paired with adaptogens reduces stress and promotes rejuvenation."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/33751906/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/31623400/"
            },
            {
              label: "Study 3",
              href: "https://link.springer.com/article/10.1007/s11130-019-00771-5"
            }
          ]
        },
        {
          label: "Used In",
          text: "Focus, Chill, & Sleep"
        }
      ]
    },
    {
      number: "[13]",
      color: "#ffffff",
      icon: {
        src: "/sites/noon/herbs/lions-mane-mushroom.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Lion’s Mane Mushroom",
      latin: "Hericium erinaceus",
      description: "Celebrated for its cognitive-enhancing properties, supporting memory, focus, and mental clarity. It plays a crucial role in maintaining and regenerating healthy nerve cells. It also supports cognitive performance, protects against neurodegenerative stress, and helps long-term brain health–a favorite for boosting mental sharpness.",
      bestFor: "Neuroplasticity, Focus, Mental Clarity, Neuroprotection",
      back: [
        {
          label: "Origins",
          text: "Originally found in Asia, Europe, and North America, where it grows on hardwood trees. Part of Asian culture for centuries."
        },
        {
          label: "Why We Use It",
          text: "This mushroom is rich in beta-glucans, hericenones, and erinacines that enhance neuroplasticity, the key to how you learn and adapt throughout life. It also supports immune, digestive, and heart health. It also triggers NGF (Nerve Growth Factor) production, crucial for memory and skill acquisition."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://kyushu-u.elsevierpure.com/en/publications/improvement-of-cognitive-functions-by-oral-intake-of-hericium-eri"
            },
            {
              label: "Study 2",
              href: "https://www.researchgate.net/publication/363300485_Therapeutic_potential_of_Lion's_Mane_Hericium_erinaceus_in_neurological_and_cognitive_disorders_-_a_review_of_the_literature"
            },
            {
              label: "Study 3",
              href: "https://doi.org/10.3389/fnagi.2020.00155"
            }
          ]
        },
        {
          label: "Used In",
          text: "Focus & Chill"
        }
      ]
    },
    {
      number: "[14]",
      color: "#c2c2c2",
      icon: {
        src: "/sites/noon/herbs/magnesium-glycinate.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Magnesium Glycinate",
      latin: "Magnesium glycinate",
      description: "Magnesium Glycinate is a highly absorbable form of magnesium that has calming effects on the body and mind. This powerful mineral supports muscle relaxation and nervous system balance, making it effective for promoting restful sleep and reducing stress. Unlike other forms, magnesium glycinate is gentle on the stomach and digestion.",
      bestFor: "Relaxation, Mood, Stress, Sleep",
      back: [
        {
          label: "Origins",
          text: "Magnesium is a natural mineral that is found in nuts and seeds, whole grains, and leafy green vegetables."
        },
        {
          label: "Why We Use It",
          text: "Magnesium Glycinate is especially helpful for improving sleep quality, since it supports regulation of neurotransmitters like GABA, which soothes and deactivates the nervous system. This form of magnesium promotes deep relaxation, helping you transition smoothly into a restful and peaceful night’s sleep."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://www.mdpi.com/2072-6643/9/5/429"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/21199787/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/36354243/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Sleep"
        }
      ]
    },
    {
      number: "[15]",
      color: "#8d7945",
      icon: {
        src: "/sites/noon/herbs/maitake-mushroom.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Maitake Mushroom",
      latin: "Grifola frondosa",
      description: "This adaptogenic mushroom translates to “dancing mushroom” in Japanese. It is known for its ability to boost your body’s natural defenses by activating white blood cells to help protect against illness and infections. Rich in antioxidants, Maitake also fights inflammation and oxidative stress, promoting longevity and healthy aging.",
      bestFor: "Immunity, Neuroprotection, Memory, Learning",
      back: [
        {
          label: "Origins",
          text: "Native to the northern hemisphere, growing on hardwood trees in forests across Asia, Europe, and North America."
        },
        {
          label: "Why We Use It",
          text: "It contains powerful bioactive compounds like beta-glucans and D-fraction, which can enhance immune function and promote overall health. Recent studies have also supported their potential improvement in memory and learning by supporting brain cell communication and neuroplasticity."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://link.springer.com/article/10.1007/s00262-014-1628-6"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/36070433/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/36749053/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Chill"
        }
      ]
    },
    {
      number: "[16]",
      color: "#a9b1db",
      icon: {
        src: "/sites/noon/herbs/passionflower.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Passionflower",
      latin: "Passiflora incarnata",
      description: "Used in traditional medicines to help anxiety and insomnia, releasing the tensions in the body and mind. Its benefits include calmed nerves, reduced body aches, and deeper sleep at higher concentrations. It’s neuroprotective bioactives also protect the brain and memory.",
      bestFor: "Anxiety, Stress, Relaxation, Pain, Memory",
      back: [
        {
          label: "Origins",
          text: "Passionflower has been used in Native American, European, and Traditional Chinese Medicines for thousands of years."
        },
        {
          label: "Why We Use It",
          text: "Passionflower supports a relaxed mind, reduced stress and anxiety and improved sleep quality. It may boost levels of GABA in our brain, a calming neurotransmitter. Passionflower contains the bioactive component called vitexin, which strengthens the memory and increases brain-derived neurotropic factor (BDNF), supporting brain cell growth and function."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/11679026/"
            },
            {
              label: "Study 2",
              href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7766837/?t"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/30951822/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Chill & Sleep"
        }
      ]
    },
    {
      number: "[17]",
      color: "#ffffff",
      icon: {
        src: "/sites/noon/herbs/poria-cocos-mushroom.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Poria Cocos Mushroom",
      latin: "Wolfiporia extensa",
      description: "Traditionally used to treat insomnia and calm the mind, while supporting skin benefits including radiant, hydrated skin by promoting moisture retention and reduction in inflammation. With its unique ability to nourish both your skin and your sleep quality, Poria cocos offers the best of both worlds—beauty and wellness combined.",
      bestFor: "Sleep, Skin Hydration and Radiance",
      back: [
        {
          label: "Origins",
          text: "Found primarily in East Asia growing on the roots of pine trees, used in Traditional Chinese Medicine for over 2000 years."
        },
        {
          label: "Why We Use It",
          text: "By supporting restorative sleep, it helps your body rejuvenate overnight ensuring you wake up revitalized. It enhances skin hydration and vitality, allowing you to glow from the inside out. It also contains poriatin and other bioactives, which can also balance electrolyte levels that support cell function and neurogenesis."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://doi.org/10.3390/nu15194242"
            },
            {
              label: "Study 2",
              href: "https://doi.org/10.1002/fsn3.4048"
            },
            {
              label: "Study 3",
              href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10672746/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Sleep"
        }
      ]
    },
    {
      number: "[18]",
      color: "#8d7945",
      icon: {
        src: "/sites/noon/herbs/reishi.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Reishi Mushroom",
      latin: "Ganoderma lucidum",
      description: "Known as the mushroom of immortality, or the red queen of mushrooms, it supports stress relief, deep sleep, and vitality. Reishi is your perfect companion for both mind and body rejuvenation. Its immune-boosting properties and powerful antioxidants also help protect against oxidative stress.",
      bestFor: "Vitality, Stress, Rejuvenation, Neuroprotection",
      back: [
        {
          label: "Origins",
          text: "Native to East Asia, Reishi (or Lingzi) Mushroom was used in Ancient China for its health benefits that promote longevity."
        },
        {
          label: "Why We Use It",
          text: "It’s packed with potent bioactives like ganoderic acid and powerful antioxidants like polysaccharides and triterpenes, which help reduce stress, calm inflammation, and promote deep sleep, so you wake up feeling refreshed. By supporting your daily rhythms, it promotes alertness during the day and relaxation at night."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/19939212/"
            },
            {
              label: "Study 2",
              href: "https://doi.org/10.1089/jmf.2005.8.53"
            },
            {
              label: "Study 3",
              href: "https://doi.org/10.1186/s12866-021-02361-5"
            }
          ]
        },
        {
          label: "Used In",
          text: "In the Zone & Matcha Chocolate Delights, Chill & Sleep"
        }
      ]
    },
    {
      number: "[19]",
      color: "#c9c98d",
      icon: {
        src: "/sites/noon/herbs/rhodiola-rosea-root.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Rhodiola",
      latin: "Rhodiola rosea",
      description: "Rhodiola Rosea root, also known as the golden root, is the ultimate stress and fatigue-buster. Supercharged with antioxidants that enhance resilience to mental and physical stressors and support a lifted mood. It also supports cognitive and physical performance.",
      bestFor: "Energy, Stress, Cognitive function, Mood",
      back: [
        {
          label: "Origins",
          text: "Native to cold, harsh, and mountainous regions of the Northern Hemisphere including Canada, US, and Russia."
        },
        {
          label: "Why We Use It",
          text: "Abundant antioxidants like rosavin and salidroside fight against stress and support good mood by communicating with our natural stress systems and our feel good brain signals like dopamine and serotonin."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9228580/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/11081987/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/22228617/"
            }
          ]
        },
        {
          label: "Used In",
          text: "In the Zone & Matcha Chocolate Delights, Focus & Chill"
        }
      ]
    },
    {
      number: "[20]",
      color: "#d2727b",
      icon: {
        src: "/sites/noon/herbs/schisandra.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Schisandra Berry",
      latin: "Schisandra chinensis",
      description: "Schisandra berry has powerful antioxidant properties that promote overall wellbeing. It supports cognition health from boosting your energy levels to elevating focus. It may also sharpen your mental acuity, helping you feel more alert and engaged. It’s an adaptogenic herb that supports liver function, digestion, and hormonal balance.",
      bestFor: "Energy, Memory, Neuroprotection",
      back: [
        {
          label: "Origins",
          text: "Native to the regions of Asia and North America, the plant and its berries thrive in mixed forests."
        },
        {
          label: "Why We Use It",
          text: "Schisandra berry is rich in bioactive metabolites known as lignans, particularly schisandrin A and B, which possess strong antioxidant properties. These lignans help reduce oxidative stress in the brain and liver, offering neuroprotective benefits. They also exhibit anti-inflammatory effects, enhancing overall health."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://doi.org/10.3390/nu11020333"
            },
            {
              label: "Study 2",
              href: "https://doi.org/10.3389/fnut.2023.1227027"
            },
            {
              label: "Study 3",
              href: "https://doi.org/10.3390/ijerph17072475"
            }
          ]
        },
        {
          label: "Used In",
          text: "In the Zone & Matcha Chocolate Delights"
        }
      ]
    },
    {
      number: "[21]",
      color: "#473220",
      icon: {
        src: "/sites/noon/herbs/shiitake-mushroom.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Shiitake Mushroom",
      latin: "Lentinula edodes",
      description: "Shiitake mushrooms were traditionally believed to enhance longevity by boosting immunity and fighting against colds and headaches, while supporting overall well-being. They are packed with essential nutrients and bioactives that provide powerful antioxidant defense that support a strong immune system.",
      bestFor: "Immunity, Antioxidant, Well-being",
      back: [
        {
          label: "Origins",
          text: "Mainly found naturally in Japan & China growing on deciduous trees. First cultivated in the Song Dynasty in China around 1209."
        },
        {
          label: "Why We Use It",
          text: "Its nutrients and bioactives like polysaccharides, beta-glucans and lentinans work together to enhance immune function, keeping your body resilient and helping you fight off harmful microbes. Its rich nutrient profile (like B vitamins, selenium and more) help maintain a healthy cardiovascular system."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://pubmed.ncbi.nlm.nih.gov/34375514/"
            },
            {
              label: "Study 2",
              href: "https://pubmed.ncbi.nlm.nih.gov/23756400/"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/25866155/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Chill"
        }
      ]
    },
    {
      number: "[22]",
      color: "#c9c98d",
      icon: {
        src: "/sites/noon/herbs/tremella-mushroom.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Tremella Mushroom",
      latin: "Tremella fuciformis,",
      description: "Tremella mushrooms are best known for their powerful ability to hydrate and rejuvenate the skin, earning them a reputation as a beauty-boosting superfood. But this mushroom isn’t just for skin—Tremella also supports brain health by enhancing memory and executive function.",
      bestFor: "Skin Health, Beauty, Sleep",
      back: [
        {
          label: "Origins",
          text: "Thriving in humid tropical regions like Asia, Americas, and Australia, commonly used in Asian cuisine and wellness practices."
        },
        {
          label: "Why We Use It",
          text: "Rich in Tremella polysaccharides, this mushroom helps lock in moisture and improve skin elasticity, giving you a radiant, youthful glow. Its unique blend of nutrients, including ergothioneine, provides potent antioxidant protection, reducing oxidative stress and promoting healthy brain connections."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://doi.org/10.1177/20587384211000541"
            },
            {
              label: "Study 2",
              href: "https://www.liebertpub.com/doi/10.1089/jmf.2017.4063"
            },
            {
              label: "Study 3",
              href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8172338/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Sleep"
        }
      ]
    },
    {
      number: "[23]",
      color: "#d2727b",
      icon: {
        src: "/sites/noon/herbs/turkey-tail-mushroom.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Turkey Tail Mushroom",
      latin: "Coriolus versicolor",
      description: "They support the immune system and protect the brain and gut. In addition to their immune-boosting properties, they're rich in prebiotics that nourish the gut microbiome, promoting a healthy balance of beneficial bacteria. Its anti-inflammatory properties also help reduce digestive discomfort and maintain overall gut function.",
      bestFor: "Immunity, Stress, Neuroprotection, Gut Health",
      back: [
        {
          label: "Origins",
          text: "Found globally across different habitats, Turkey tail mushrooms thrive across North America, Europe, and Asia."
        },
        {
          label: "Why We Use It",
          text: "Turkey Tail mushrooms contain bioactive compounds like polysaccharopeptide (PSP) and polysaccharide krestin (PSK) that enhance immune function by stimulating the production of white blood cells, while helping your body fend off infections, providing holistic protection to the mind and body."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://doi.org/10.1615/intjmedmushrooms.v17.i3.50"
            },
            {
              label: "Study 2",
              href: "https://doi.org/10.4161/gmic.29558"
            },
            {
              label: "Study 3",
              href: "https://bmccomplementmedtherapies.biomedcentral.com/articles/10.1186/s12906-019-2681-7"
            }
          ]
        },
        {
          label: "Used In",
          text: "Chill"
        }
      ]
    },
    {
      number: "[24]",
      color: "#473220",
      icon: {
        src: "/sites/noon/herbs/valerian-root.svg",
        alt: "",
        width: 90,
        height: 90
      },
      title: "Valerian Root",
      latin: "Valeriana officinalis",
      description: "Valerian is a resilient flowering plant, with its roots in particular considered a nervine relaxant herb. It’s best known to diminish stress, anxiety, and restlessness, reduce sleep latency and onset, helping you fall asleep faster and stay asleep longer for a tranquil night’s rest. Its unique bioactives support better sleep.",
      bestFor: "Stress, Anxiety, Restlessness, Sleep",
      back: [
        {
          label: "Origins",
          text: "Valerian naturally grows in Europe and Asia, and was once documented by Hippocrates for its potential therapeutic uses."
        },
        {
          label: "Why We Use It",
          text: "Its key bioactive compounds like valerenic acid and valepotriates, interact with the brain’s calming chemical, GABA, promoting its activity to alleviate anxiety and restlessness. The anxiolytic effects also come from its action on serotonin and adenosine receptors, and its ability to lower heart rate and blood pressure."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://link.springer.com/article/10.1007/s12325-023-02708-6"
            },
            {
              label: "Study 2",
              href: "https://onlinelibrary.wiley.com/doi/10.1002/ptr.1027"
            },
            {
              label: "Study 3",
              href: "https://doi.org/10.1037/1099-9809.6.1.84"
            }
          ]
        },
        {
          label: "Used In",
          text: "Sleep"
        }
      ]
    },
    {
      number: "[25]",
      color: "#c9c98d",
      icon: null,
      title: "Vitamin B Complex",
      latin: "Vitamin B6, B9, B12",
      description: "Our vitamin B complex includes 3 essential B vitamins crucial for various bodily functions, particularly brain health and energy metabolism. Vitamins B6 (pyridoxine), B9 (folate), and B12 (cobalamin) are especially critical for memory and cognitive performance, neuroprotection, and mood regulation.",
      bestFor: "Energy, Mood, Memory, Cognition",
      back: [
        {
          label: "Origins",
          text: "Considered essential vitamins that support daily functions. Found naturally in leafy vegetables, legumes, nuts, and meats."
        },
        {
          label: "Why We Use It",
          text: "B vitamins provide building blocks for neurotransmitter production such as serotonin and dopamine–main signals in the brain essential for a stable, good mood. They are involved in memory and processing speed, facilitating the conversion of food into energy, which allows for quick thinking and deep cognitive processing."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://www.intechopen.com/chapters/86489"
            },
            {
              label: "Study 2",
              href: "https://doi.org/10.1186/s12877-021-02253-3"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/31787369/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Focus"
        }
      ]
    },
    {
      number: "[26]",
      color: "#d2727b",
      icon: null,
      title: "Vitamin D3",
      latin: "Cholecalciferol",
      description: "Vitamin D (or the sunshine vitamin) is produced naturally when our skin is exposed to sunlight's UVB rays. Vitamin D deficiency is considered a global health issue affecting regions including North America, Middle East, South Asia, & Europe. Vitamin D3 is key to lifting your mood, supporting immunity, while fostering overall well-being.",
      bestFor: "Immunity, Mood, Bone Health, Brain Health",
      back: [
        {
          label: "Origins",
          text: "Vitamin D can be produced by the body when exposed to sunlight and found in foods like fish, meat, cheeses, and mushrooms."
        },
        {
          label: "Why We Use It",
          text: "Vitamin D3 supports mood regulation by influencing serotonin levels, helping you feel more positive and balanced. It plays an important role in immunity, strengthening your body’s defense against foreign invaders. It also supports health and longevity by promoting strong bones, muscle function, and cardiovascular health."
        },
        {
          label: "Key Studies",
          studies: [
            {
              label: "Study 1",
              href: "https://www.eurekaselect.com/article/130413"
            },
            {
              label: "Study 2",
              href: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.987203/full"
            },
            {
              label: "Study 3",
              href: "https://pubmed.ncbi.nlm.nih.gov/23713872/"
            }
          ]
        },
        {
          label: "Used In",
          text: "Focus"
        }
      ]
    }
  ]
};

export const faqPage: { title: string; groups: NoonFaqGroup[] } = {
  title: "Frequently Asked Questions",
  groups: [
    {
      title: "Welcome to NOON",
      items: [
        {
          question: "What is NOON?",
          answerHtml: "<p>NOON is a next-generation cognitive wellness company that blends neuroscience and the power of plants to help you reach your fullest potential through innovative, science-backed tools. By creating beautifully designed and sensory engaging products, we transform wellness into a seamless, joyful part of your life.</p>"
        },
        {
          question: "What are nootropics? What are adaptogens?",
          answerHtml: "<p>Nootropics are cognitive-enhancing supplements that boost creativity, motivation, and mental performance–helping you unlock your brain’s hidden potential.</p><p>Adaptogens complement this by supporting your body’s stress response, promoting balanced energy and overall well-being.</p><p><a href=\"/pages/herbal-index\">Explore our Herbal Index</a></p>"
        },
        {
          question: "What are nootropic ‘stacks’?",
          answerHtml: "<p>A nootropic stack is a mix of nootropic herbs designed to work in synergy together to deliver longer-lasting, more powerful effects than compared to single nootropics taken on their own.</p><p><a href=\"/pages/herbal-index\">Explore our Nootropics in our Herbal Index</a></p>"
        },
        {
          question: "What are functional mushrooms? Are they psychedelic?",
          answerHtml: "<p>Functional mushrooms are health-boosting mushrooms like reishi and lion’s mane, used to support immunity, focus, and stress relief. They are not psychedelic and instead enhance wellness with benefits.</p><p><a href=\"/pages/herbal-index\">Explore our Mushrooms in our Herbal Index</a></p>"
        }
      ]
    },
    {
      title: "Gummy Delights",
      items: [
        {
          question: "What are NOON Functional Mushroom Gummy Delights?",
          answerHtml: "<p>NOON Gummy Delights are a first of its kind dual-layer gummy made with science-backed Functional Mushroom Superblends that combine beneficial mushrooms (like Lion’s Mane, Reishi, Chaga, etc) with natural adaptogens, nootropics and vitamins. They are designed for your best mind and mood—supporting focus, immunity, sleep, and overall well-being.</p>"
        },
        {
          question: "Why are these different from other gummies?",
          answerHtml: "<p>Firstly, our gummies are formulated by a team of neuroscientists and clinicians with dedicated research into finding the best synergies amongst plants and plant compounds to create powerful and real results. Secondly, NOON’s neuroscience-backed gummies use a patent-pending dual-layer encapsulation technology to maximize potency, delivering concentrated mushroom and herbal extracts that provide immediate and lasting wellness benefits. Call this the one gummy to rule them all.</p>"
        },
        {
          question: "Are NOON Gummy Delights non-GMO and vegan-friendly?",
          answerHtml: "<p>Yes! Our gummies are non-GMO, vegan-friendly and made from 100% plant and mushroom-based ingredients.</p>"
        },
        {
          question: "Are NOON Gummy Delights gluten-free?",
          answerHtml: "<p>Yes, NOON gummies are gluten-free and fully plant-based.</p>"
        },
        {
          question: "Are NOON Gummy Delights sugar-free?",
          answerHtml: "<p>Yes, NOON gummies are sugar-free. We believe in creating the healthiest and most effective gummy supplement possible. Sugar is often addictive, and we made these purposefully with less of a sweet taste and flavor to ensure these are not consumed like candy. Sugar can often offset the benefits of herbs, so we opt for a sugar-free experience to preserve the potency of our gummies.</p>"
        },
        {
          question: "How do NOON FOCUS Gummy Delights work?",
          answerHtml: "<p>Our energy-boosting ingredients–like B Vitamins, Green Tea, Cordyceps, and more–offer steady focus without the jitters. NOON gummies support long-lasting, feel-good energy, without added caffeine.</p>"
        },
        {
          question: "How do NOON CHILL Gummy Delights work?",
          answerHtml: "<p>They’re composed of the highest quality 7-mushroom superblend plus nootropics and adaptogens to lift overall wellness, tackling stress and anxiety, while strengthening immunity.</p>"
        },
        {
          question: "How do NOON SLEEP Gummy Delights work?",
          answerHtml: "<p>Our Sleep Gummy Delights, featuring Reishi, Ashwagandha, Passionflower, and more, help you drift into your best sleep with ease. We skip the melatonin, so you get rejuvenating rest without next-day grogginess.</p>"
        }
      ]
    },
    {
      title: "Chocolate Delights",
      items: [
        {
          question: "What are NOON Chocolate Delights?",
          answerHtml: "<p>NOON Chocolate Delights are science-backed, functional mushroom chocolates powered by a potent superblend of natural adaptogens and nootropics designed to boost focus and energy. They’re offered in delicious Dark Chocolate and Matcha varieties.</p>"
        },
        {
          question: "What makes NOON Chocolate Delights special?",
          answerHtml: "<p>Crafted with premium, concentrated mushroom and herbal extracts, NOON Chocolate Delights are formulated by expert neuroscientists and clinicians to unlock optimal plant synergies that support clearer thinking, good mood, and lifted motivation.</p>"
        },
        {
          question: "Is dark chocolate good for you?",
          answerHtml: "<p>Yes! Cacao, the star ingredient of chocolate, is actually one of the OG nootropics. Cherished as a sacred ingredient by the Mayans and Aztecs, cacao is packed with nutrients that pair perfectly with adaptogens and nootropic herbs for feel-good energy.</p>"
        },
        {
          question: "Is your chocolate vegan-friendly?",
          answerHtml: "<p>Yes, our bean-to-bar chocolate is cruelty-free and made from 100% plant and mushroom-based ingredients.</p><p><a href=\"/pages/herbal-index\">Explore our Herbal Index</a></p>"
        },
        {
          question: "Are your chocolates sustainably-sourced?",
          answerHtml: "<p>NOON chocolates are made using TCHO’s traceable and sustainably-sourced, fair-trade ingredients.</p>"
        }
      ]
    },
    {
      title: "How to Use Our Products",
      items: [
        {
          question: "Can I take NOON products with other supplements?",
          answerHtml: "<p>Yes. Although they are designed to work on their own, our gummies and chocolates are generally safe to be taken alongside your regular supplement regimen, and should enhance the function of most other supplements. If ever in doubt, consult your healthcare provider for further information.</p>"
        },
        {
          question: "Can I take NOON products if I’m pregnant or breastfeeding?",
          answerHtml: "<p>If you are pregnant, breastfeeding, or have any health concerns and are looking to make changes to your health and wellness routine, we recommend always consulting your healthcare practitioner.</p>"
        },
        {
          question: "Can I give NOON products to my children?",
          answerHtml: "<p>NOON Gummies and Chocolates are formulated for adults and our dosages are indicated for those 18+ years old. While our formulas are plant-based and contain no synthetic compounds, we recommend consulting with your child’s pediatrician for safe dosing.</p>"
        },
        {
          question: "How should I store my NOON products?",
          answerHtml: "<p>It’s best to store your gummies and chocolates in its container or pouch, at room temperature, away from heat and direct sunlight. NOON Chocolates can also be stored in the fridge.</p>"
        },
        {
          question: "Can I take NOON Mushroom Gummy Delights daily? How many can I take?",
          answerHtml: "<p>NOON Mushroom Gummy Delights are designed to be taken every day. We recommend 2-4 gummies in the day (Focus or Chill) or the evening (Chill or Sleep), preferably after food.</p>"
        },
        {
          question: "How quickly will I start feeling the effects? How long do the benefits last?",
          answerHtml: "<p>Effects kick in within 30 minutes and last for 3-4 hours. Short-term benefits last 3-4 hours; long-term improvements in mood, immunity, and rejuvenation may appear after 3+ weeks of daily use.</p>"
        },
        {
          question: "What is the best way to take my NOON Chocolate Delights?",
          answerHtml: "<p>Start with 1 piece, letting the chocolate melt in your mouth to access the active ingredients & full potential effects. For a stronger effect, take 1 more piece after 45 minutes, or pair with coffee or matcha.</p>"
        },
        {
          question: "Can I take NOON Chocolate Delights daily? How many can I take?",
          answerHtml: "<p>NOON Chocolate Delights are designed to be taken daily. We suggest starting with 1 dose (1 piece) and enjoying up to 4 pieces across the day for moments needing extra focus. We know it’s so delicious!</p>"
        },
        {
          question: "How quickly will I start feeling the effects? How long do the benefits last?",
          answerHtml: "<p>A feel-good energy boost kicks in within 20-60 minutes. Lasting up to 3 hours–perfect for getting a big task done or getting into the creative flow. Short-term benefits last 3-4 hours; long-term improvements in mood, immunity, and rejuvenation may appear after 3+ weeks of daily use.</p>"
        }
      ]
    },
    {
      title: "Orders and Subscriptions",
      items: [
        {
          question: "Where do you ship to?",
          answerHtml: "<p>NOON currently ships to the United States, Canada, and select EU/UK countries (Austria, Belgium, Croatia, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Luxembourg, Monaco, Montenegro, Netherlands, Norway, Poland, Portugal, Romania, Serbia, Slovakia, Slovenia, Spain, Sweden, Switzerland, United Kingdom).</p><p>See all <a href=\"/policies/shipping-policy\">Shipping & Returns</a></p>"
        },
        {
          question: "Where can I make a wholesale order?",
          answerHtml: "<p>Absolutely, if you are interested in a wholesale order or large-scale gifting, reach out to us at <a href=\"mailto:wholesale@noon.world\">wholesale@noon.world</a>.</p>"
        },
        {
          question: "How do subscriptions work?",
          answerHtml: "<p>Our subscription program offers flexible delivery options and recurring benefits. Subscribers can choose delivery frequency and enjoy exclusive discounts on eligible products. Upon enrollment, you’ll receive a confirmation of your subscription and a prompt to create a <a href=\"/account\">NOON Account</a>. Subsequent orders will be automatically created based on your chosen delivery schedule.</p>"
        },
        {
          question: "Can I adjust the shipping frequency of my subscription?",
          answerHtml: "<p>Yes, you can log into your <a href=\"/account\">NOON Account here</a> here to adjust the delivery frequency. If you have any questions, please reach out to our custom support team at <a href=\"mailto:hello@noon.world\">hello@noon.world</a>.</p>"
        },
        {
          question: "How can I update my NOON account information for my subscription?",
          answerHtml: "<p>You can change and manage your subscription and account information by logging into your <a href=\"/account\">NOON Account</a>. If you need any help, please reach out to our custom support team at <a href=\"mailto:hello@noon.world\">hello@noon.world</a>.</p>"
        }
      ]
    },
    {
      title: "Contact Us",
      items: [
        {
          question: "",
          answerHtml: ""
        }
      ]
    }
  ]
};

export const shopAll: NoonCollection = {
  handle: "all",
  title: "Shop All NOON",
  rows: [
    {
      layout: "cards",
      cells: [
        {
          kind: "card",
          handle: "focusgummy",
          href: "/products/focusgummy",
          image: {
            src: "/sites/noon/shop/focus-bottle-gummy.webp",
            alt: "NOON Focus Gummy",
            width: 1400,
            height: 1684
          },
          aspect: "5 / 6",
          title: "NOON Focus Gummy",
          price: "$38",
          rating: 4.9,
          reviews: 21,
          tagline: "For Clean, Energized Productivity*"
        },
        {
          kind: "card",
          handle: "chillgummy",
          href: "/products/chillgummy",
          image: {
            src: "/sites/noon/shop/chill-bottle-gummy.webp",
            alt: "NOON Chill Gummy",
            width: 1400,
            height: 1677
          },
          aspect: "5 / 6",
          title: "NOON Chill Gummy",
          price: "$38",
          rating: 4.55,
          reviews: 22,
          tagline: "For Happy Calm & Less Stress*"
        },
        {
          kind: "card",
          handle: "sleepgummy",
          href: "/products/sleepgummy",
          image: {
            src: "/sites/noon/shop/sleep-bottle-gummy.webp",
            alt: "NOON Sleep Gummy",
            width: 1400,
            height: 1676
          },
          aspect: "5 / 6",
          title: "NOON Sleep Gummy",
          price: "$38",
          rating: 4.74,
          reviews: 35,
          tagline: "For Deep & Rejuvenating ZZs*"
        }
      ]
    },
    {
      layout: "v4",
      cells: [
        {
          kind: "card",
          handle: "the-trifecta-kit",
          href: "/products/the-trifecta-kit",
          image: {
            src: "/sites/noon/shop/gummy-trifecta.webp",
            alt: "The Trifecta Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Trifecta Kit",
          price: "$72",
          wasPrice: "$96",
          rating: 4.78,
          reviews: 85,
          tagline: "The 360 Gummy Trio with 16% savings"
        },
        {
          kind: "image",
          image: {
            src: "/sites/noon/shop/gummy-macro-sleep.webp",
            alt: "",
            width: 1200,
            height: 1598
          }
        },
        {
          kind: "card",
          handle: "chocolatedelights-duo",
          href: "/products/chocolatedelights-duo",
          image: {
            src: "/sites/noon/shop/choco-duo-1.webp",
            alt: "The Chocolate Delights Duo",
            width: 1400,
            height: 1560
          },
          aspect: "5 / 6",
          badge: "Extra 25% off",
          title: "The Chocolate Delights Duo",
          price: "$30",
          wasPrice: "$40",
          rating: 5,
          reviews: 5,
          tagline: "For Energy, Focus & Good Mood"
        }
      ]
    },
    {
      layout: "v4",
      cells: [
        {
          kind: "card",
          handle: "the-essentials-kit",
          href: "/products/the-essentials-kit",
          image: {
            src: "/sites/noon/shop/essentials-kit.webp",
            alt: "The Essentials Kit",
            width: 1400,
            height: 1536
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Essentials Kit",
          price: "$21",
          wasPrice: "$28",
          rating: 4.75,
          reviews: 76,
          tagline: "The Mini Sample Set"
        },
        {
          kind: "image",
          image: {
            src: "/sites/noon/shop/gummyscape.webp",
            alt: "",
            width: 1200,
            height: 970
          }
        },
        {
          kind: "card",
          handle: "thediscoverykit",
          href: "/products/thediscoverykit",
          image: {
            src: "/sites/noon/shop/family-kit.webp",
            alt: "The Discovery Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Discovery Kit",
          price: "$97.50",
          wasPrice: "$130",
          rating: 4.73,
          reviews: 85,
          tagline: "The ultimate kit from AM to PM for less"
        }
      ]
    },
    {
      layout: "cards",
      cells: [
        {
          kind: "card",
          handle: "am-pm-kit",
          href: "/products/am-pm-kit",
          image: {
            src: "/sites/noon/shop/focus-sleep.webp",
            alt: "The AM to PM Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The AM to PM Kit",
          price: "$52.50",
          wasPrice: "$70",
          tagline: "Perfect mornings & perfect evenings"
        },
        {
          kind: "card",
          handle: "flowstate-kit",
          href: "/products/flowstate-kit",
          image: {
            src: "/sites/noon/shop/focus-chill.webp",
            alt: "The Flow State Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Flow State Kit",
          price: "$52.50",
          wasPrice: "$70",
          tagline: "Goodbye scatterbrain, hello focus"
        },
        {
          kind: "card",
          handle: "wind-down-kit",
          href: "/products/wind-down-kit",
          image: {
            src: "/sites/noon/shop/sleep-chill.webp",
            alt: "The Wind Down Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Wind Down Kit",
          price: "$52.50",
          wasPrice: "$70",
          tagline: "Soft landing into deep rest"
        }
      ]
    },
    {
      layout: "v3",
      cells: [
        {
          kind: "card",
          handle: "inthezonedelights",
          href: "/products/inthezonedelights",
          image: {
            src: "/sites/noon/shop/chocolate-compacts.webp",
            alt: "In the Zone Chocolate Delights",
            width: 1400,
            height: 1400
          },
          aspect: "1 / 1.1",
          title: "In the Zone Chocolate Delights",
          price: "$23",
          rating: 4.2,
          reviews: 5,
          tagline: "For focus, energy & good mood"
        },
        {
          kind: "image",
          image: {
            src: "/sites/noon/shop/checker-chocolate.webp",
            alt: "",
            width: 1600,
            height: 1293
          }
        }
      ]
    },
    {
      layout: "v2",
      cells: [
        {
          kind: "image",
          image: {
            src: "/sites/noon/shop/people.webp",
            alt: "",
            width: 1600,
            height: 1294
          }
        },
        {
          kind: "card",
          handle: "matchadelights",
          href: "/products/matchadelights",
          image: {
            src: "/sites/noon/shop/matcha-1.webp",
            alt: "Matcha Chocolate Delights",
            width: 1400,
            height: 1749
          },
          aspect: "1 / 1.1",
          badge: "Best seller",
          title: "Matcha Chocolate Delights",
          price: "$23",
          rating: 5,
          reviews: 2,
          tagline: "For Clean Energy, Calm Focus & Good Mood"
        }
      ]
    }
  ]
};

export const holidayShop: NoonCollection = {
  handle: "holiday-shop",
  title: "The Holiday Shop",
  banner: {
    image: {
      src: "/sites/noon/shop/holiday-banner.webp",
      alt: "",
      width: 2400,
      height: 868
    },
    mobileImage: "/sites/noon/shop/holiday-banner-mobile.webp"
  },
  rows: [
    {
      layout: "promo",
      cells: [
        {
          kind: "tile",
          background: "#472020",
          eyebrow: "BLACK FRIDAY SPECIAL",
          title: "Save an extra 25% on all Bundles"
        },
        {
          kind: "card",
          handle: "the-trifecta-kit",
          href: "/products/the-trifecta-kit",
          image: {
            src: "/sites/noon/shop/gummy-trifecta.webp",
            alt: "The Trifecta Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Trifecta Kit",
          price: "$72",
          wasPrice: "$96",
          rating: 4.78,
          reviews: 85,
          tagline: "The 360 Gummy Trio with 16% savings"
        },
        {
          kind: "card",
          handle: "the-essentials-kit",
          href: "/products/the-essentials-kit",
          image: {
            src: "/sites/noon/shop/essentials-kit.webp",
            alt: "The Essentials Kit",
            width: 1400,
            height: 1536
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Essentials Kit",
          price: "$21",
          wasPrice: "$28",
          rating: 4.75,
          reviews: 76,
          tagline: "The Mini Sample Set"
        }
      ]
    },
    {
      layout: "cards",
      cells: [
        {
          kind: "card",
          handle: "thediscoverykit",
          href: "/products/thediscoverykit",
          image: {
            src: "/sites/noon/shop/family-kit.webp",
            alt: "The Discovery Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Discovery Kit",
          price: "$97.50",
          wasPrice: "$130",
          rating: 4.73,
          reviews: 85,
          tagline: "The ultimate kit from AM to PM for less"
        },
        {
          kind: "card",
          handle: "chocolatedelights-duo",
          href: "/products/chocolatedelights-duo",
          image: {
            src: "/sites/noon/shop/choco-duo-1.webp",
            alt: "The Chocolate Delights Duo",
            width: 1400,
            height: 1560
          },
          aspect: "5 / 6",
          badge: "Extra 25% off",
          title: "The Chocolate Delights Duo",
          price: "$30",
          wasPrice: "$40",
          rating: 5,
          reviews: 5,
          tagline: "For Energy, Focus & Good Mood"
        },
        {
          kind: "card",
          handle: "am-pm-kit",
          href: "/products/am-pm-kit",
          image: {
            src: "/sites/noon/shop/focus-sleep.webp",
            alt: "The AM to PM Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The AM to PM Kit",
          price: "$52.50",
          wasPrice: "$70",
          tagline: "Perfect mornings & perfect evenings"
        }
      ]
    },
    {
      layout: "v4",
      cells: [
        {
          kind: "card",
          handle: "wind-down-kit",
          href: "/products/wind-down-kit",
          image: {
            src: "/sites/noon/shop/sleep-chill.webp",
            alt: "The Wind Down Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Wind Down Kit",
          price: "$52.50",
          wasPrice: "$70",
          tagline: "Soft landing into deep rest"
        },
        {
          kind: "image",
          image: {
            src: "/sites/noon/science/mushrooms.webp",
            alt: "",
            width: 1200,
            height: 1200
          }
        },
        {
          kind: "card",
          handle: "flowstate-kit",
          href: "/products/flowstate-kit",
          image: {
            src: "/sites/noon/shop/focus-chill.webp",
            alt: "The Flow State Kit",
            width: 1400,
            height: 1634
          },
          aspect: "5 / 6",
          badge: "Extra 25% Off",
          title: "The Flow State Kit",
          price: "$52.50",
          wasPrice: "$70",
          tagline: "Goodbye scatterbrain, hello focus"
        }
      ]
    }
  ]
};

export const products: Record<string, NoonProduct> = {
  focusgummy: {
    handle: "focusgummy",
    title: "NOON Focus Gummy",
    rating: 4.9,
    reviews: 21,
    tagColor: "#8d7945",
    tags: [
      "Sugar-Free",
      "Vegan",
      "Non-GMO",
      "10:1 Plant Extracts"
    ],
    descriptionHtml: "<p><strong>Dual-layer gummies you can feel. </strong>Designed by neuroscientists that supports improved crystal-clear thinking, sharp concentration and boosted energy. NOON Focus Gummies combine core daily vitamins and key adaptogenic mushrooms for your mind & mood. No jitters, cliffs or dependences.*<br><br>Brainpower in a 2-in-1 gummy that supports energy and focus.*</p>",
    benefits: "Clean, Energized Productivity*· 60 pieces · Orange-Peach Flavor",
    heroAspect: "898 / 1080",
    gallery: [
      {
        image: {
          src: "/sites/noon/shop/focus-bottle-gummy.webp",
          alt: "NOON Focus Gummy",
          width: 1600,
          height: 1924
        },
        aspect: "898 / 1080"
      },
      {
        image: {
          src: "/sites/noon/pdp/focus-2.webp",
          alt: "NOON Focus Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      },
      {
        image: {
          src: "/sites/noon/pdp/focus-3.webp",
          alt: "NOON Focus Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      },
      {
        image: {
          src: "/sites/noon/pdp/focus-4.webp",
          alt: "NOON Focus Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      },
      {
        image: {
          src: "/sites/noon/pdp/focus-5.webp",
          alt: "NOON Focus Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      }
    ],
    options: [
      "1 pack",
      "2 pack",
      "3 pack"
    ],
    purchase: {
      price: "$38",
      addToBag: "Add to Bag",
      subscription: {
        label: "Subscribe & Save",
        save: "Save 20%",
        price: "$30.40",
        plans: [
          "Delivered every 2 weeks",
          "Delivered every month",
          "Delivered every 2 months"
        ],
        defaultPlan: 1,
        perks: [
          "Free Shipping",
          "Seasonal mood object gift",
          "Edit your frequency or cancel at any time"
        ],
        singleLabel: "Single Purchase"
      }
    },
    intro: "Made to be a healthy and powerful mushroom gummy for daily ritual. For those who take their wellbeing with intention- we did the hard part so you can enjoy living. Sustainably sourced ingredients without the harmful additives. We’re powering an all-natural movement.*",
    images: [
      {
        src: "/sites/noon/pdp/focus-editorial.webp",
        alt: "NOON Focus Gummy",
        width: 1000,
        height: 1249
      },
      {
        src: "/sites/noon/pdp/focus-detail.webp",
        alt: "NOON Focus Gummy",
        width: 1000,
        height: 1249
      },
      {
        src: "/sites/noon/pdp/focus-ed.webp",
        alt: "NOON Focus Gummy",
        width: 1000,
        height: 1255
      }
    ],
    bestFor: {
      title: "93% Experienced increased focus and productivity within the first 45 minutes of taking 2 gummies*",
      note: "*Based on an conducted beta test of 25 people",
      items: [
        {
          summary: "Best For",
          open: true,
          bullets: [
            "Clarity to focus on important tasks*",
            "Clearing brain fog and scattered thoughts*",
            "Getting into the flow zone*",
            "Elevating energy and reducing stress*"
          ]
        },
        {
          summary: "What’s Inside",
          open: false,
          html: "Proprietary Focus Mushroom SuperBlend containing Green Tea Extract (leaf, 10:1), Lion’s Mane Mushroom Extract (fruiting body, 10:1), Cordyceps Mushroom Extract (fruiting body, 10:1), Rhodiola Extract (root, 10:1), Goji Berry Extract (fruit, 10:1), L-theanine, Vitamin B6 (Pyridoxine), Vitamin B9 (Folate), Vitamin B12 (Methylcobalamin), and Vitamin D3 (Cholecalciferol). Other ingredients: Water, Maltitol, Stevia (Steviol glycosides) Leaf Extract, Pectin, L-Malic Acid, Sodium Citrate, Natural Fruit Flavor, Natural Food Color, Carnauba Wax."
        },
        {
          summary: "How to Take",
          open: false,
          html: "Take 2-4 gummies daily. Chew these gummies well to access the bioactives & full potential effect. Best after food. For a boosted effect, take 2 more gummies after 45 minutes. Can be combined with NOON Chill Gummies for a calm but focused experience."
        }
      ]
    },
    effects: [
      {
        icon: {
          src: "/sites/noon/pdp/effect-time-to-work.png",
          alt: "",
          width: 40,
          height: 40
        },
        title: "Time to Work",
        text: "Within 20-45 minutes, gentle on ramp*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-after-effect.png",
          alt: "",
          width: 44,
          height: 36
        },
        title: "Post Use",
        text: "No energy cliffs or negative dependencies*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-neuroscience.png",
          alt: "",
          width: 50,
          height: 30
        },
        title: "The Neuroscience",
        text: "Short and longterm cognitive benefits*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-experience.png",
          alt: "",
          width: 27,
          height: 46
        },
        title: "Experience More",
        text: "Boosted with caffeine or coffee*"
      }
    ],
    quotes: [
      {
        background: "#7E5A65",
        text: "I felt more focus I think noticeably within an hour of taking them and I also felt more awake. I wasn’t hyper focused as if I was taking adhd meds or another drug but it was just a nice boost.",
        author: "Sophie H. , New York"
      },
      {
        background: "#706D6E",
        text: "Loved how clear-headed the focus gummies made me feel. The first time I took it, I felt great. I would lock into my work for about 3 hours straight...clear mind, less brain fog, less mental chatter.",
        author: "Mimosa T. , California"
      },
      {
        background: "#473220",
        text: "They definitely made my morning tasks and routines more enjoyable, and made me feel more present in the moment instead of doing tasks on autopilot mode. I also noticed better creative performance in the morning, which usually happens later in the afternoon.",
        author: "Marco M., Nashville"
      }
    ],
    science: {
      title: "Delights backed by neuroscience and clinically researched ingredients for proven results",
      text: "Each gummy has 8+ natural ingredients carefully selected using clinical research. No additives, no sugar. We’re harnessing the best of plant technology that works together to help your mind & body adapt to life’s stress while helping you access mental clarity, higher cognition and better mood.*"
    },
    ingredients: [
      {
        dot: "#ffffff",
        icon: {
          src: "/sites/noon/herbs/lions-mane-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Lion’s Mane Mushroom",
        description: "Ultimate brainpower in a mushroom – Lion’s mane boosts memory, sharpens focus, and supports clear thinking"
      },
      {
        dot: "#d2727b",
        icon: {
          src: "/sites/noon/herbs/cordyceps-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Cordyceps Mushroom",
        description: "A powerful mushroom for energy, improving circulation and oxygen levels that enhance cognitive performance"
      },
      {
        dot: "#c9c98d",
        icon: {
          src: "/sites/noon/herbs/green-tea-leaf.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Green Tea Leaf",
        description: "An antioxidant with high levels of catechins that increases focus and mental alertness"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/l-theanine.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "L-Theanine",
        description: "An amino acid naturally occurring in teas and mushrooms that promotes attention and reaction time"
      },
      {
        dot: "#d2727b",
        icon: {
          src: "/sites/noon/herbs/goji-berry.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Goji Berry",
        description: "This small yet mighty fruit fuels your energy and focus, while protecting against stress and inflammation"
      },
      {
        dot: "#c9c98d",
        icon: {
          src: "/sites/noon/herbs/rhodiola-rosea-root.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Rhodiola",
        description: "A fast-acting golden root that boosts mental endurance and alertness, helping you combat fatigue and boost your mood"
      }
    ],
    exploreScience: {
      label: "Explore the Science",
      href: "/pages/science"
    },
    faq: [
      {
        question: "How do NOON FOCUS Gummy Delights work?",
        answer: "They support improved focus and clarity with our Proprietary Focus Mushroom SuperBlend with vitamins and nootropics. This powerful combo is backed by research to enhance alertness and cognitive function, so you can stay on top of your game.*"
      },
      {
        question: "How do NOON gummy delights provide energy without added caffeine?",
        answer: "Ingredients–like B Vitamins, Green Tea Extract, Cordyceps, Rhodiola, and Goji Berry–offer improved clean focus without the jitters. We’re all about long-lasting, feel-good energy!*"
      },
      {
        question: "What is the recommended timing for use?",
        answer: "Allow 30–45 minutes after taking them to see how they can best fit into your day. With consistent use, it may take 3+ weeks to find your new rhythm. Individual experiences may vary.*"
      },
      {
        question: "Can I take them daily? How many can I take?",
        answer: "NOON Mushroom Gummy Delights are designed to be taken every day. You can take them multiple times across the day if you feel the need. We recommend 2-4 gummies a day, preferably after food.*"
      },
      {
        question: "Can I take them with other supplements?",
        answer: "Yes! Although they are designed to work on their own, all of our gummies are generally safe to be taken alongside your regular regimen. If ever in doubt, consult your healthcare provider for further information.*"
      }
    ],
    pairs: [
      {
        handle: "chillgummy",
        href: "/products/chillgummy",
        image: {
          src: "/sites/noon/shop/chill-bottle-gummy.webp",
          alt: "NOON Chill Gummy",
          width: 800,
          height: 1000
        },
        title: "NOON Chill Gummy • $38",
        tagline: "For Happy Calm & Less Stress*"
      },
      {
        handle: "sleepgummy",
        href: "/products/sleepgummy",
        image: {
          src: "/sites/noon/shop/sleep-bottle-gummy.webp",
          alt: "NOON Sleep Gummy",
          width: 800,
          height: 1000
        },
        title: "NOON Sleep Gummy • $38",
        tagline: "For Deep & Rejuvenating ZZs*"
      }
    ]
  },
  chillgummy: {
    handle: "chillgummy",
    title: "NOON Chill Gummy",
    rating: 4.55,
    reviews: 22,
    tagColor: "#3d3d3d",
    tags: [
      "Sugar-Free",
      "Vegan",
      "Non-GMO",
      "10:1 Plant Extracts"
    ],
    descriptionHtml: "<p><strong>Dual-layer gummies you can feel. </strong>NOON Chill Gummies help you take the edge off and stay fresh - no drowsiness. Designed by neuroscientists to support calm and balance, helping with mental clarity under stress.*<br><br>Experience the calming power of 7 functional mushrooms and adaptogens.*</p>",
    benefits: "Happy Calm & Less Stress*· 60 pieces · Crisp Apple Flavor",
    heroAspect: "900 / 1078",
    gallery: [
      {
        image: {
          src: "/sites/noon/shop/chill-bottle-gummy.webp",
          alt: "NOON Chill Gummy",
          width: 1600,
          height: 1916
        },
        aspect: "900 / 1078"
      },
      {
        image: {
          src: "/sites/noon/pdp/chill-2.webp",
          alt: "NOON Chill Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      },
      {
        image: {
          src: "/sites/noon/pdp/chill-3.webp",
          alt: "NOON Chill Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      },
      {
        image: {
          src: "/sites/noon/pdp/chill-5.webp",
          alt: "NOON Chill Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      }
    ],
    options: [
      "1 pack",
      "2 pack",
      "3 pack"
    ],
    purchase: {
      price: "$38",
      addToBag: "Add to Bag",
      subscription: {
        label: "Subscribe & Save",
        save: "Save 20%",
        price: "$30.40",
        plans: [
          "Delivered every 2 weeks",
          "Delivered every month",
          "Delivered every 2 months"
        ],
        defaultPlan: 1,
        perks: [
          "Free Shipping",
          "Seasonal mood object gift",
          "Edit your frequency or cancel at any time"
        ],
        singleLabel: "Single Purchase"
      }
    },
    intro: "A master combo of functional mushrooms and adaptogens designed to complement moments of clarity, balance, and feeling in tune. We did the hard work to find the best synergies between plants, with sustainably sourced ingredients for a clean, boosted chill.*",
    images: [
      {
        src: "/sites/noon/pdp/chill-6.webp",
        alt: "NOON Chill Gummy",
        width: 1000,
        height: 1249
      },
      {
        src: "/sites/noon/pdp/chill-7.webp",
        alt: "NOON Chill Gummy",
        width: 1000,
        height: 1249
      },
      {
        src: "/sites/noon/pdp/chill-8.webp",
        alt: "NOON Chill Gummy",
        width: 1000,
        height: 1255
      }
    ],
    bestFor: {
      title: "90% Experienced reduced stress, leading to a calmer, happier mindset from 2 gummies*",
      note: "*Based on an conducted beta test of 25 people",
      items: [
        {
          summary: "Best For",
          open: true,
          bullets: [
            "Feeling calm and clear under moments of stress*",
            "Maintaining clarity under pressure*",
            "Feeling energetically balanced*",
            "Elevating overall mood without feeling drowsy*"
          ]
        },
        {
          summary: "What’s Inside",
          open: false,
          html: "Proprietary Chill Mushroom SuperBlend containing Ashwagandha Extract (root, 10:1), Rhodiola Extract (root, 10:1), Reishi Mushroom Extract (fruiting body, 10:1), Cordyceps Mushroom Extract (fruiting body, 10:1), Chaga Mushroom Extract (sclerotium, 10:1), Lion's Mane Mushroom Extract (fruiting body, 10:1), Maitake Mushroom Extract (fruiting body), Turkey Tail Mushroom Extract (fruiting body), Shiitake Mushroom Extract (fruiting body), Passionflower Extract (aerial parts), L-theanine, and GABA (Y-aminobutyric acid). Other ingredients: Water, Maltitol, Stevia (Steviol glycosides) Leaf Extract, Pectin, L-Malic Acid, Sodium Citrate, Natural Fruit Flavor, Natural Food Color, Carnauba Wax."
        },
        {
          summary: "How to Take",
          open: false,
          html: "Take 2-4 gummies daily. Chew these gummies well to access the bioactives & full potential effect. Best after food. For a boosted effect, take 2 more gummies after 45 minutes. Can be combined with NOON FOCUS Gummies for a calm but focused experience.*"
        }
      ]
    },
    effects: [
      {
        icon: {
          src: "/sites/noon/pdp/effect-time-to-work.png",
          alt: "",
          width: 40,
          height: 40
        },
        title: "Time to Work",
        text: "Within 20-45 minutes, gentle on ramp*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-after-effect.png",
          alt: "",
          width: 44,
          height: 36
        },
        title: "Post Use",
        text: "No drowsiness or feeling tired, just balanced*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-neuroscience.png",
          alt: "",
          width: 50,
          height: 30
        },
        title: "The Neuroscience",
        text: "Short and longterm cognitive wellbeing*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-experience.png",
          alt: "",
          width: 27,
          height: 46
        },
        title: "Experience More",
        text: "Combine with NOON Focus gummies for a boost*"
      }
    ],
    quotes: [
      {
        background: "#514B3D",
        text: "The chill ones have been very nice, I definitely feel it as if my usual tension spots relax.",
        author: "Adrienne L. , Cleveland"
      },
      {
        background: "#706D6E",
        text: "I was quite surprised. It really kept me at ease. I felt as if I had walked out of a massage an hour ago.",
        author: "Nico B. , New York"
      },
      {
        background: "#8D7945",
        text: "Within half hour after taking, I felt calm both in my body and mind. I took it in the evening when I got home from work. I hoped this would help me relax and deter me from taking an edible and they did.",
        author: "Sophie H. , New York"
      }
    ],
    science: {
      title: "Delights backed by neuroscience and clinically researched ingredients for proven results",
      text: "Each gummy features 8+ natural ingredients, carefully selected based on scientific research and clinical review. No additives, no sugar. We’re harnessing the best of plant technology that works together to support your mind & body adapt to life’s stress. Designed to help with mental clarity, higher cognition and better mood.*"
    },
    ingredients: [
      {
        dot: "#7e5a65",
        icon: {
          src: "/sites/noon/herbs/ashwagandha-root.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Ashwagandha",
        description: "A revitalizing adaptogen that promotes healthy sleep patterns and can aid memory and attention"
      },
      {
        dot: "#8d7945",
        icon: {
          src: "/sites/noon/herbs/reishi.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Reishi Mushroom",
        description: "The immortal mushroom! Studied to eliminate stress & inflammation, and helps you wake up feeling rejuvenated"
      },
      {
        dot: "#d2727b",
        icon: {
          src: "/sites/noon/herbs/cordyceps-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Cordyceps Mushroom",
        description: "A powerful mushroom for energy, improving circulation and oxygen levels that enhance cognitive performance"
      },
      {
        dot: "#473220",
        icon: {
          src: "/sites/noon/herbs/chaga-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Chaga Mushroom",
        description: "A nutrient-dense fungus used for boosting immunity; high in antioxidants to fend off fatigue and stress"
      },
      {
        dot: "#ffffff",
        icon: {
          src: "/sites/noon/herbs/lions-mane-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Lion’s Mane Mushroom",
        description: "Ultimate brainpower in a mushroom – Lion’s mane boosts memory, sharpens focus, and supports clear thinking"
      },
      {
        dot: "#8d7945",
        icon: {
          src: "/sites/noon/herbs/maitake-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Maitake Mushroom",
        description: "Boosts your natural defense system and supports longevity with its potent antioxidants that counter inflammation"
      },
      {
        dot: "#473220",
        icon: {
          src: "/sites/noon/herbs/shiitake-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Shiitake Mushroom",
        description: "Helps keep your body strong, improving immune function, fighting off microbes, and preventing cell damage"
      },
      {
        dot: "#d2727b",
        icon: {
          src: "/sites/noon/herbs/turkey-tail-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Turkey Tail Mushroom",
        description: "Supports immune and gut health with anti-inflammatory and prebiotic properties that aid the gut microbiome"
      },
      {
        dot: "#a9b1db",
        icon: {
          src: "/sites/noon/herbs/passionflower.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Passionflower",
        description: "A relaxing herb extract that aids in sleep and releases the tensions in the body and mind"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/l-theanine.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "L-Theanine",
        description: "An amino acid naturally occurring in teas and mushrooms that promotes attention and reaction time"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/gaba.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "GABA",
        description: "A calming neurotransmitter that helps relax the mind to unwind from states of anxiety, stress and fear"
      },
      {
        dot: "#c9c98d",
        icon: {
          src: "/sites/noon/herbs/rhodiola-rosea-root.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Rhodiola",
        description: "A fast-acting golden root that boosts mental endurance and alertness, helping you combat fatigue and boost your mood"
      }
    ],
    exploreScience: {
      label: "Explore the Science",
      href: "/pages/science"
    },
    faq: [
      {
        question: "How do NOON CHILL gummy delights work?",
        answer: "They support balance and good mood using our Proprietary Chill Mushroom SuperBlend, packed with adaptogens and nootropics. This powerful blend is backed by research to support easing stress, calming nerves, and lifting spirits.*"
      },
      {
        question: "What is the Super Mushroom Blend that powers the Chill Gummies?",
        answer: "Our Super Mushroom Blend features the highest quality fruiting body mushrooms like Reishi, Cordyceps, Chaga, Lion's Mane, Maitake, Turkey, and Shiitake. Together, they support overall wellness while strengthening immunity.*"
      },
      {
        question: "What is the recommended timing for use?",
        answer: "Allow 30–45 minutes after taking them to see how they can best fit into your day. With consistent use, it may take 3+ weeks to find your new rhythm. Individual experiences may vary.*"
      },
      {
        question: "Can I take them daily? How many can I take?",
        answer: "NOON Mushroom Gummy Delights are designed to be taken every day. You can take them multiple times across the day if you feel the need. We recommend 2-4 gummies a day, preferably after food.*"
      },
      {
        question: "Can I take them with other supplements?",
        answer: "Yes! Although they can be taken on their own, our gummies can also be incorporated into many existing supplement regimens. Individual needs vary, so if you're combining products and have any questions or concerns, consult your healthcare provider for further information.*"
      }
    ],
    pairs: [
      {
        handle: "focusgummy",
        href: "/products/focusgummy",
        image: {
          src: "/sites/noon/shop/focus-bottle-gummy.webp",
          alt: "NOON Focus Gummy",
          width: 800,
          height: 1000
        },
        title: "NOON Focus Gummy • $38",
        tagline: "For Clean, Energized Productivity*"
      },
      {
        handle: "sleepgummy",
        href: "/products/sleepgummy",
        image: {
          src: "/sites/noon/shop/sleep-bottle-gummy.webp",
          alt: "NOON Sleep Gummy",
          width: 800,
          height: 1000
        },
        title: "NOON Sleep Gummy • $38",
        tagline: "For Deep & Rejuvenating ZZs*"
      }
    ]
  },
  sleepgummy: {
    handle: "sleepgummy",
    title: "NOON Sleep Gummy",
    rating: 4.74,
    reviews: 35,
    tagColor: "#7e5a65",
    tags: [
      "Sugar-Free",
      "Vegan",
      "No Melatonin",
      "10:1 Plant Extracts"
    ],
    descriptionHtml: "<p><strong>Dual-layer gummies you can feel. </strong>NOON Sleep Gummies crafted by neuroscientists to support regulating your natural sleep cycle, helping to fall asleep and wake up feeling refreshed- naturally. These nightly delights are infused with a powerful blend of adaptogens to help relax the body and quiet the swirling thoughts before bedtime. Melatonin-free.*<br><br>Access deeper sleep and inner rejuvenation with the power of mushrooms.*</p>",
    benefits: "Deep & Restorative Sleep*· 60 pieces · Berry White Tea Flavor",
    heroAspect: "902 / 1080",
    gallery: [
      {
        image: {
          src: "/sites/noon/shop/sleep-bottle-gummy.webp",
          alt: "NOON Sleep Gummy",
          width: 1600,
          height: 1916
        },
        aspect: "902 / 1080"
      },
      {
        image: {
          src: "/sites/noon/pdp/sleep-2.webp",
          alt: "NOON Sleep Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      },
      {
        image: {
          src: "/sites/noon/pdp/sleep-3.webp",
          alt: "NOON Sleep Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      },
      {
        image: {
          src: "/sites/noon/pdp/sleep-5.webp",
          alt: "NOON Sleep Gummy",
          width: 1600,
          height: 2000
        },
        aspect: "1040 / 1300"
      }
    ],
    options: [
      "1 pack",
      "2 pack",
      "3 pack"
    ],
    purchase: {
      price: "$38",
      addToBag: "Add to Bag",
      subscription: {
        label: "Subscribe & Save",
        save: "Save 20%",
        price: "$30.40",
        plans: [
          "Delivered every 2 weeks",
          "Delivered every month",
          "Delivered every 2 months"
        ],
        defaultPlan: 1,
        perks: [
          "Free Shipping",
          "Seasonal mood object gift",
          "Edit your frequency or cancel at any time"
        ],
        singleLabel: "Single Purchase"
      }
    },
    intro: "Access real deep sleep. We’ve combined the cleanest adaptogens, functional mushrooms and nootropics to support quieting the neuro-chatter in your brain and relax your body. Sustainably sourced ingredients to power a clean, natural and dependable aid for the best sleep every night (and for the rest of your life).*",
    images: [
      {
        src: "/sites/noon/pdp/sleep-6.webp",
        alt: "NOON Sleep Gummy",
        width: 1000,
        height: 1249
      },
      {
        src: "/sites/noon/pdp/sleep-7.webp",
        alt: "NOON Sleep Gummy",
        width: 1000,
        height: 1249
      },
      {
        src: "/sites/noon/pdp/sleep-8.webp",
        alt: "NOON Sleep Gummy",
        width: 1000,
        height: 1255
      }
    ],
    bestFor: {
      title: "92% noted improved sleep quality, waking up feeling refreshed and rejuvenated from 2 gummies*",
      note: "*Based on an conducted beta test of 25 people",
      items: [
        {
          summary: "Best For",
          open: true,
          bullets: [
            "Falling asleep quickly and staying asleep longer*",
            "Reducing night time nerves*",
            "Getting over jetlag*",
            "Reducing overall daily stress*",
            "Rejuvenating your skin overnight*"
          ]
        },
        {
          summary: "What’s Inside",
          open: false,
          html: "Proprietary Sleep Mushroom SuperBlend containing Ashwagandha Extract (root, 10:1), Passionflower Extract (aerial parts), Valerian Extract (root, 10:1), Reishi Mushroom Extract (fruiting body, 10:1), Tremella Mushroom Extract (fruiting body, 10:1), Poria Cocos Extract (sclerotium, 10:1), GABA (Y-aminobutyric acid), L-theanine, Magnesium glycinate, and Chamomile Extract (flower). Other ingredients: Water, Maltitol, Stevia (Steviol glycosides) Leaf Extract, Pectin, L-Malic Acid, Sodium Citrate, Natural Fruit Flavor, Natural Food Color, Carnauba Wax."
        },
        {
          summary: "How to Take",
          open: false,
          html: "Take 2-4 gummies 30 minutes before bed. Chew these gummies well to access the bioactives & full potential effect. For a boosted effect, take 2 more gummies after 45 minutes.*"
        }
      ]
    },
    effects: [
      {
        icon: {
          src: "/sites/noon/pdp/effect-time-to-work.png",
          alt: "",
          width: 40,
          height: 40
        },
        title: "Time to Work",
        text: "Effects set in within 20-45 minutes, gentle on ramp*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-after-effect.png",
          alt: "",
          width: 44,
          height: 36
        },
        title: "Post Use",
        text: "Wake up feeling refreshed- no drowsiness*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-neuroscience.png",
          alt: "",
          width: 50,
          height: 30
        },
        title: "The Neuroscience",
        text: "Short and longterm cognitive benefits*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-experience.png",
          alt: "",
          width: 27,
          height: 46
        },
        title: "Experience More",
        text: "Combine with Chill for longer relaxation*"
      }
    ],
    quotes: [
      {
        background: "#8D7945",
        text: "Felt a calm, and heaviness in my eyelids within 10-15 minutes! I don’t have a hard time sleeping but these were perfect for the week I had and also encouraged me to adhere to a bedtime routine (vs. watching a show). They had you in a sleep zone!",
        author: "Thea H. , New York"
      },
      {
        background: "#3D3D3D",
        text: "Love the texture! This works a lot quicker and is more enjoyable to take than other sleep supplements.",
        author: "Jason C. , New York"
      },
      {
        background: "#C2C2C2",
        text: "It gave me a very very deep sleep, 10/10. Also love the flavor.",
        author: "Wippy S. , New York"
      }
    ],
    science: {
      title: "Delights backed by neuroscience and clinically researched ingredients for proven results",
      text: "Each gummy has 8+ natural ingredients carefully selected using clinical research. No additives, no sugar. We’re harnessing the best of plant technology that works together to help your mind & body adapt to life’s stress while helping you access mental clarity, higher cognition, better mood- and better skin.*"
    },
    ingredients: [
      {
        dot: "#7e5a65",
        icon: {
          src: "/sites/noon/herbs/ashwagandha-root.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Ashwagandha",
        description: "A revitalizing adaptogen that promotes healthy sleep patterns and can aid memory and attention"
      },
      {
        dot: "#a9b1db",
        icon: {
          src: "/sites/noon/herbs/passionflower.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Passionflower",
        description: "A relaxing herb extract that aids in sleep and releases the tensions in the body and mind"
      },
      {
        dot: "#473220",
        icon: {
          src: "/sites/noon/herbs/valerian-root.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Valerian Root",
        description: "A calming herb extract that reduces stress, anxiety, and restlessness, helping you fall asleep faster"
      },
      {
        dot: "#c9c98d",
        icon: {
          src: "/sites/noon/herbs/tremella-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Tremella Mushroom",
        description: "Best known for its skin beauty properties, this mushroom also improves memory and executive function"
      },
      {
        dot: "#ffffff",
        icon: {
          src: "/sites/noon/herbs/poria-cocos-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Poria Cocos Mushroom",
        description: "Unlocks beauty sleep, supporting deep rest and radiant, hydrated skin–enjoy the best of two worlds"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/gaba.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "GABA",
        description: "A calming neurotransmitter that helps relax the mind to unwind from states of anxiety, stress and fear"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/l-theanine.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "L-Theanine",
        description: "An amino acid naturally occurring in teas and mushrooms that promotes attention and reaction time"
      },
      {
        dot: "#d2b126",
        icon: {
          src: "/sites/noon/herbs/chamomile-leaf.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Chamomile",
        description: "A soothing extract packed with terpenes and flavonoids that ease restlessness and irritability"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/magnesium-glycinate.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Magnesium Glycinate",
        description: "A soothing aid for the ultimate calm, helping you sleep better and ease anxiety and stress overall"
      }
    ],
    exploreScience: {
      label: "Explore the Science",
      href: "/pages/science"
    },
    faq: [
      {
        question: "How do NOON SLEEP gummy delights work?",
        answer: "Our Proprietary Sleep Mushroom SuperBlend helps melts away built up stress with a mix of adaptogens and nootropics. Crafted to improve relaxation, and enjoy deeper, better sleep– so you can wake up feeling refreshed.*"
      },
      {
        question: "How do NOON gummy delights support sleep without melatonin?",
        answer: "Our formula, featuring Ashwagandha, Passionflower, Valerian Root, Reishi, and Chamomile, help you drift into sleep, rested and ready. We skip the melatonin to reduce next-day grogginess.*"
      },
      {
        question: "What is the recommended timing for use?",
        answer: "Allow 20-30 minutes to see how these best fit into your routine. Long-term benefits of skin rejuvenation may appear after 3+ weeks of daily use, results may vary.*"
      },
      {
        question: "Can I take them with other supplements?",
        answer: "Yes! Although they can be taken on their own, our gummies can also be incorporated into many existing supplement regimens. Individual needs vary, so if you're combining products and have any questions or concerns, consult your healthcare provider for further information.*"
      }
    ],
    pairs: [
      {
        handle: "focusgummy",
        href: "/products/focusgummy",
        image: {
          src: "/sites/noon/shop/focus-bottle-gummy.webp",
          alt: "NOON Focus Gummy",
          width: 800,
          height: 1000
        },
        title: "NOON Focus Gummy • $38",
        tagline: "For Clean, Energized Productivity*"
      },
      {
        handle: "chillgummy",
        href: "/products/chillgummy",
        image: {
          src: "/sites/noon/shop/chill-bottle-gummy.webp",
          alt: "NOON Chill Gummy",
          width: 800,
          height: 1000
        },
        title: "NOON Chill Gummy • $38",
        tagline: "For Happy Calm & Less Stress*"
      }
    ]
  },
  thediscoverykit: {
    handle: "thediscoverykit",
    title: "The Discovery Kit",
    rating: 4.73,
    reviews: 85,
    tagColor: "#3d3d3d",
    tags: [
      "Vegan",
      "Sugar-Free",
      "Non-GMO",
      "10:1 Extracts",
      "Organic"
    ],
    descriptionHtml: "<p>The <strong>NOON Discovery Kit</strong> containing all of our incredible products: Focus, Chill and Sleep Mushroom Gummy Delights, Matcha and In the Zone Chocolate Delights. </p> <p><br>The ultimate kit of daily mushroom delights for the mind & body, from AM to PM. Each product is carefully crafted by our team of Neuroscientists and Clinical Doctors to ensure efficacy, experience and taste.</p>",
    benefits: "Natural Focused Energy*· Greater Calm*· Deeper Sleep*",
    heroAspect: "1755 / 2048",
    gallery: [
      {
        image: {
          src: "/sites/noon/shop/family-kit.webp",
          alt: "The Discovery Kit",
          width: 1600,
          height: 1867
        },
        aspect: "1755 / 2048"
      },
      {
        image: {
          src: "/sites/noon/pdp/choco-duo-2.webp",
          alt: "The Discovery Kit",
          width: 1600,
          height: 1783
        },
        aspect: "1400 / 1560"
      },
      {
        image: {
          src: "/sites/noon/pdp/gummy-texture.webp",
          alt: "The Discovery Kit",
          width: 1600,
          height: 2000
        },
        aspect: "1638 / 2048"
      }
    ],
    options: [],
    purchase: {
      price: "$97.50",
      wasPrice: "$130",
      addToBag: "Add to Bag"
    },
    intro: "",
    images: [
      {
        src: "/sites/noon/pdp/discovery-kit-2.webp",
        alt: "The Discovery Kit",
        width: 1000,
        height: 1249
      },
      {
        src: "/sites/noon/pdp/discovery-kit-3.webp",
        alt: "The Discovery Kit",
        width: 1000,
        height: 1249
      },
      {
        src: "/sites/noon/pdp/discovery-kit-4.webp",
        alt: "The Discovery Kit",
        width: 1000,
        height: 1255
      }
    ],
    bestFor: {
      title: "Live life to the fullest. Feel naturally boosted with the gift of energy, good mood and deep sleep.*",
      note: "Clean, clinically-researched ingredients. No filler.",
      items: [
        {
          summary: "Best For",
          open: true,
          bullets: [
            "Replacing negatively habit forming dr*gs*",
            "Natural solutions for daily stress*",
            "Sharing with a friend*"
          ]
        },
        {
          summary: "Focus Gummy Ingredients",
          open: false,
          html: "Proprietary Focus Mushroom SuperBlend containing Green Tea Extract (10:1), Lion’s Mane Mushroom Extract (fruiting body, 10:1), Cordyceps Mushroom Extract (fruiting body, 10:1), Rhodiola Extract (root, 10:1), Goji Berry Extract (fruit, 10:1), L-theanine, Vitamin B6 (Pyridoxine), Vitamin B9 (Folate), Vitamin B12 (Methylcobalamin), and Vitamin D3 (Cholecalciferol)."
        },
        {
          summary: "Sleep Gummy Ingredients",
          open: false,
          html: "Proprietary Sleep Mushroom SuperBlend containing Ashwagandha Extract (root, 10:1), Passionflower Extract (aerial parts), Valerian Extract (root, 10:1), Reishi Mushroom Extract (fruiting body, 10:1), Tremella Mushroom Extract (fruiting body, 10:1), Poria Cocos Extract (sclerotium, 10:1), GABA (Y-aminobutyric acid), L-theanine, Magnesium glycinate, and Chamomile Extract (flower)."
        },
        {
          summary: "In the Zone Ingredients",
          open: false,
          html: "Cacao Seed Extract, Calendula, American Ginseng, Echinacea Purpea & Angustfolia, Rhodiola Rosea Root, Reishi (Fruiting Body), Schisandra, Other Ingredients: Organic Cocoa Butter, Organic Cane Sugar, Organic Vanilla Beans."
        },
        {
          summary: "Matcha Ingredients",
          open: false,
          html: "Reishi Mushroom Extract (Ganoderma lucidum), Echinacea Extract (Echinacea purpurea and Angustifolia), Rhodiola Extract (Rhodiola rosea), Cacao Seed Extract (Theobroma cacao), Calendula Extract (Calendula officinalis), American Ginseng Extract (Panax quinquefolius), Schisandra Extract (Schisandra chinensis), Organic Cacao Butter, Organic Gluten Free Oat Flour, Organic Cane Sugar, Organic Cashew Butter, Organic Coconut Oil, Sea Salt, Organic Vanilla Beans"
        }
      ]
    },
    effects: [
      {
        icon: {
          src: "/sites/noon/pdp/effect-time-to-work.png",
          alt: "",
          width: 40,
          height: 40
        },
        title: "Time to Work",
        text: "Within 20-45 minutes, gentle on ramp*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-after-effect.png",
          alt: "",
          width: 44,
          height: 36
        },
        title: "Post Use",
        text: "Natural energy & balance*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-neuroscience.png",
          alt: "",
          width: 50,
          height: 30
        },
        title: "The Neuroscience",
        text: "Short and longterm cognitive benefits*"
      },
      {
        icon: {
          src: "/sites/noon/pdp/effect-experience.png",
          alt: "",
          width: 27,
          height: 46
        },
        title: "Experience More",
        text: "Combine products for boosted effects*"
      }
    ],
    quotes: [],
    science: {
      title: "Delights backed by neuroscience and clinically researched ingredients for proven results",
      text: ""
    },
    ingredients: [
      {
        dot: "#473220",
        icon: {
          src: "/sites/noon/herbs/cacao-seed-extract.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Cacao Seed",
        description: "Protects and improves brain plasticity, supporting our ability to learn, change, and adapt, and elevates good mood"
      },
      {
        dot: "#8d7945",
        icon: {
          src: "/sites/noon/herbs/reishi.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Reishi Mushroom",
        description: "The immortal mushroom! Studied to eliminate stress & inflammation, and helps you wake up feeling rejuvenated"
      },
      {
        dot: "#7e5a65",
        icon: {
          src: "/sites/noon/herbs/ashwagandha-root.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Ashwagandha",
        description: "A revitalizing adaptogen that promotes healthy sleep patterns and can aid memory and attention"
      },
      {
        dot: "#d2b126",
        icon: {
          src: "/sites/noon/herbs/calendula.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Calendula",
        description: "Also known as marigold, this helps to relieve physical fatigue and tension, especially in the digestive system"
      },
      {
        dot: "#d2727b",
        icon: {
          src: "/sites/noon/herbs/schisandra.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Schisandra Berry",
        description: "A powerful antioxidant that helps you feel zoned in with elevated energy, focus, and alertness"
      },
      {
        dot: "#a9b1db",
        icon: {
          src: "/sites/noon/herbs/echinacea-purpe-angustifolia.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Echinacea",
        description: "A neuroprotective antioxidant that acts as your immunity shield for faster recovery and helping your body react better to stress"
      },
      {
        dot: "#8d7945",
        icon: {
          src: "/sites/noon/herbs/american-ginseng.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "American Ginseng",
        description: "Traditionally used to help relieve nervousness and help maintain a healthy immune system"
      },
      {
        dot: "#c9c98d",
        icon: {
          src: "/sites/noon/herbs/rhodiola-rosea-root.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Rhodiola",
        description: "A fast-acting golden root that boosts mental endurance and alertness, helping you combat fatigue and boost your mood"
      },
      {
        dot: "#473220",
        icon: {
          src: "/sites/noon/herbs/valerian-root.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Valerian Root",
        description: "A calming herb extract that reduces stress, anxiety, and restlessness, helping you fall asleep faster"
      },
      {
        dot: "#a9b1db",
        icon: {
          src: "/sites/noon/herbs/passionflower.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Passionflower",
        description: "A relaxing herb extract that aids in sleep and releases the tensions in the body and mind"
      },
      {
        dot: "#8d7945",
        icon: {
          src: "/sites/noon/herbs/maitake-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Maitake Mushroom",
        description: "Boosts your natural defense system and supports longevity with its potent antioxidants that counter inflammation"
      },
      {
        dot: "#473220",
        icon: {
          src: "/sites/noon/herbs/shiitake-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Shiitake Mushroom",
        description: "Helps keep your body strong, improving immune function, fighting off microbes, and preventing cell damage"
      },
      {
        dot: "#c9c98d",
        icon: {
          src: "/sites/noon/herbs/tremella-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Tremella Mushroom",
        description: "Best known for its skin beauty properties, this mushroom also improves memory and executive function"
      },
      {
        dot: "#ffffff",
        icon: {
          src: "/sites/noon/herbs/poria-cocos-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Poria Cocos Mushroom",
        description: "Unlocks beauty sleep, supporting deep rest and radiant, hydrated skin–enjoy the best of two worlds"
      },
      {
        dot: "#ffffff",
        icon: {
          src: "/sites/noon/herbs/lions-mane-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Lion’s Mane Mushroom",
        description: "Ultimate brainpower in a mushroom – Lion’s mane boosts memory, sharpens focus, and supports clear thinking"
      },
      {
        dot: "#d2727b",
        icon: {
          src: "/sites/noon/herbs/cordyceps-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Cordyceps Mushroom",
        description: "A powerful mushroom for energy, improving circulation and oxygen levels that enhance cognitive performance"
      },
      {
        dot: "#473220",
        icon: {
          src: "/sites/noon/herbs/chaga-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Chaga Mushroom",
        description: "A nutrient-dense fungus used for boosting immunity; high in antioxidants to fend off fatigue and stress"
      },
      {
        dot: "#d2727b",
        icon: {
          src: "/sites/noon/herbs/turkey-tail-mushroom.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Turkey Tail Mushroom",
        description: "Supports immune and gut health with anti-inflammatory and prebiotic properties that aid the gut microbiome"
      },
      {
        dot: "#c9c98d",
        icon: {
          src: "/sites/noon/herbs/green-tea-leaf.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Green Tea Leaf",
        description: "An antioxidant with high levels of catechins that increases focus and mental alertness"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/l-theanine.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "L-Theanine",
        description: "An amino acid naturally occurring in teas and mushrooms that promotes attention and reaction time"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/gaba.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "GABA",
        description: "A calming neurotransmitter that helps relax the mind to unwind from states of anxiety, stress and fear"
      },
      {
        dot: "#c2c2c2",
        icon: {
          src: "/sites/noon/herbs/magnesium-glycinate.svg",
          alt: "",
          width: 48,
          height: 48
        },
        title: "Magnesium Glycinate",
        description: "A soothing aid for the ultimate calm, helping you sleep better and ease anxiety and stress overall"
      }
    ],
    exploreScience: {
      label: "Explore the Science",
      href: "/pages/science"
    },
    faq: [
      {
        question: "What is the recommended timing for use?",
        answer: "Allow 30–45 minutes after taking them to see how they can best fit into your day. With consistent use, it may take 3+ weeks to find your new rhythm. Individual experiences may vary.*"
      },
      {
        question: "Can I take them daily? How many can I take?",
        answer: "NOON Mushroom Gummy Delights are designed to be taken every day. We recommend 2-4 gummies in the day (Focus or Chill) or the evening (Chill or Sleep), preferably after food. For the Chocolate Delights, we suggest starting with 1-2 pieces. Enjoy up to 4 pieces across the day for moments needing extra focus.*"
      },
      {
        question: "Can I take them with other supplements?",
        answer: "Yes! Although they can be taken on their own, our gummies can also be incorporated into many existing supplement regimens. Individual needs vary, so if you're combining products and have any questions or concerns, consult your healthcare provider for further information.*"
      }
    ],
    pairs: [
      {
        handle: "matchadelights",
        href: "/products/matchadelights",
        image: {
          src: "/sites/noon/shop/matcha-1.webp",
          alt: "Matcha Chocolate Delights",
          width: 800,
          height: 1000
        },
        title: "Matcha Chocolate Delights • $23",
        tagline: "For Clean Energy, Calm Focus & Good Mood"
      },
      {
        handle: "inthezonedelights",
        href: "/products/inthezonedelights",
        image: {
          src: "/sites/noon/shop/chocolate-compacts.webp",
          alt: "In the Zone Chocolate Delights",
          width: 800,
          height: 1000
        },
        title: "In the Zone Chocolate Delights • $23",
        tagline: "For focus, energy & good mood"
      }
    ]
  }
};

export const productHandles = Object.keys(products);

export const storeLocator = {
  title: "Store Locator",
  countLabel: "stores available",
  searchPlaceholder: "Search city or zip",
  loading: "Loading stores\u2026",
};

export const blogPage = { title: "News", empty: "New stories are on their way. Check back soon." };
