import type { CwSite } from "./types";

const A = "/sites/crosswalk";
const img = (src: string, width = 1200, height = 1600, alt = ""): CwSite["quote1"]["image"] => ({ src, alt, width, height });

/** crosswalk.cl/en content, in document order. */
export const crosswalk: CwSite = {
  nav: { eng: "Eng", esp: "Esp", contact: "Contact" },
  cookie: {
    title: "Cookie Settings",
    text: "We use cookies to provide you with the best possible experience. They also allow us to analyze user behavior in order to constantly improve the website for you.",
    reject: "Reject all",
    accept: "Accept all",
    choose: "I want to choose",
  },
  hero: {
    title: ["Human Judgment for", "Evolving Technologies"],
    subtitle: "Decisions related to AI, data, and emerging technologies require legal, technical, and human understanding working together.",
  },
  statement:
    "Crosswalk advises organizations facing complex challenges in an increasingly technological and regulated environment. We bring together lawyers, engineers, and industry experts to help organizations understand risks, design solutions, and make better decisions. We believe technology should expand human capabilities and that complex problems are best addressed when different disciplines work together from the outset.",
  values: {
    header: {
      title: ["Our Practical", "Approach"],
      label: "About Us",
      summary: "Today's challenges are rarely only legal or only technical. We help organizations connect regulation, technology, and business to make decisions that work in practice.",
    },
    items: [
      {
        number: "01",
        title: "Responsability",
        summary: "New technologies create opportunities, but they also create risks. We help organizations understand those risks and make decisions that consider regulatory, operational, and reputational impact.",
        graphic: "responsibility",
      },
      {
        number: "02",
        title: "Industry Experience",
        summary: "Our team has worked across sectors including energy, mining, critical infrastructure, financial services, and digital markets. This allows us to understand the context in which decisions are made.",
        graphic: "industry",
      },
      {
        number: "03",
        title: "Efficiency",
        summary: "Technology challenges are rarely only legal or only technical. We bring both perspectives together within a single team to reduce complexity, accelerate decision-making, and deliver practical solutions.",
        graphic: "efficiency",
      },
    ],
  },
  quote1: {
    text: '"We can only see a short distance ahead, but we can see plenty there that needs to be done"',
    author: "Alan Turing - I.",
    image: img(`${A}/quote-crosswalk.webp`, 2000, 1333),
  },
  services: {
    header: {
      title: ["Advisory", "Expertise"],
      label: "Services",
      summary: "We focus on some of the key challenges organizations face today in technology, regulation, and risk management. As these areas become increasingly interconnected, organizations need advice that addresses them together.",
    },
    items: [
      {
        number: "01",
        title: "Data Protection",
        image: img(`${A}/services/01.webp`),
        paragraphs: [
          "We help organizations understand what data they use, why they use it, and the obligations associated with its processing. We combine regulatory expertise with a practical understanding of how data is used across digital systems, artificial intelligence, and emerging technologies.",
        ],
      },
      {
        number: "02",
        title: "Cibersecurity",
        image: img(`${A}/services/02.webp`),
        reverse: true,
        paragraphs: [
          "Security incidents can affect critical operations, create regulatory liabilities, and compromise sensitive information. We help organizations identify risks, respond to incidents, and strengthen their governance and oversight capabilities, taking into account the challenges that arise in increasingly digitalized environments dependent on emerging technologies.",
        ],
      },
      {
        number: "03",
        title: "AI Governance & Oversight",
        image: img(`${A}/services/03.webp`),
        paragraphs: [
          "The adoption of artificial intelligence requires clear responsibilities, risk oversight, and defined criteria for its use. We help organizations understand the capabilities and limitations of these systems and establish governance frameworks that allow them to be adopted responsibly.",
        ],
      },
      {
        number: "04",
        title: "Antitrust",
        image: img(`${A}/services/04.webp`),
        reverse: true,
        paragraphs: [
          "Technological transformation is reshaping how organizations compete and participate in markets. Our approach integrates legal and economic analysis from the outset, allowing regulatory considerations, market incentives, and technical factors to be addressed together.",
          "We advise on matters involving digital platforms, data, algorithms, technology ecosystems, and regulated markets.",
        ],
      },
      {
        number: "05",
        title: "Financial Regulation & Fintech",
        image: img(`${A}/services/05.webp`),
        paragraphs: [
          "We advise organizations that develop or use new financial infrastructures, payment systems, digital assets, and other technology-enabled services subject to regulation. Our work combines regulatory knowledge with an understanding of the technologies that support these services.",
        ],
      },
      {
        number: "06",
        title: "Regulated Industries & Critical Infrastructure",
        image: img(`${A}/services/06.webp`),
        reverse: true,
        paragraphs: [
          "Energy, mining, and critical infrastructure industries face distinct technological, regulatory, and operational challenges. Our team brings direct experience in these sectors, helping organizations contextualize risks, evaluate emerging technologies, and design solutions aligned with industry realities.",
        ],
      },
      {
        number: "07",
        title: "Technology Implementation",
        image: img(`${A}/services/07.webp`),
        paragraphs: [
          "We help transform policies, regulatory requirements, and governance models into practical tools and processes. We support the selection and implementation of technologies that allow organizations to operate with greater control, traceability, and confidence.",
        ],
      },
    ],
  },
  team: {
    header: {
      title: ["Interdisciplinary", "by Design"],
      label: "Team",
      summary: "The most complex technology challenges can rarely be solved through a single discipline. Rather than addressing legal, technical, and economic issues separately, CROSSWALK brings them together in one team.",
    },
    members: [
      {
        name: "Carolina Veas",
        role: "Lawyer",
        image: img(`${A}/team/carolina-veas.webp`, 1200, 1600, "Carolina Veas"),
        focus: "Technology Regulation · Responsible AI · Digital Markets",
        bio: [
          "Attorney from Pontificia Universidad Católica de Chile (Summa Cum Laude) and Master in Regulation from University College London, with more than 15 years of experience in technology regulation, digital markets, and responsible artificial intelligence.",
          "Her practice focuses on the regulatory challenges that arise where digital markets, emerging technologies, and evolving regulatory frameworks converge. At CROSSWALK, she leads the firm's regulatory practice.",
        ],
      },
      {
        name: "José María Hurtado",
        role: "Engineer",
        image: img(`${A}/team/jose-maria-hurtado.webp`, 1200, 1600, "José María Hurtado"),
        focus: "Artificial Intelligence · Data Governance · Technology Architecture",
        bio: [
          "Industrial Engineer from Pontificia Universidad Católica de Chile and Ph.D. in Neuroscience from the University of California, Davis, with more than 15 years of experience in data, artificial intelligence, and technology architecture.",
          "His work focuses on the responsible implementation of artificial intelligence and advanced technologies, integrating technical capabilities, governance, and regulatory considerations.",
        ],
      },
      {
        name: "Mariana Sepúlveda",
        role: "Economist",
        image: img(`${A}/team/mariana-sepulveda.webp`, 1200, 1600, "Mariana Sepúlveda"),
        focus: "Competition Economics · Financial Analysis",
        bio: [
          "Economist from the University of Chile and Graduate Diploma holder in Competition Law from Pontificia Universidad Católica de Chile, with more than 20 years of experience in competition economics and financial analysis.",
          "Her practice combines economic analysis, competitive risk assessment, and an understanding of regulated and digital markets. At CROSSWALK, she brings an economic perspective to regulatory and technology matters.",
        ],
      },
      {
        name: "Patricio Lopez C.",
        role: "Engineer",
        image: img(`${A}/team/patricio-lopez.webp`, 1200, 1600, "Patricio Lopez C."),
        focus: "Blockchain · Digital Assets · Decentralized Infrastructure",
        bio: [
          "Electrical Engineer from Pontificia Universidad Católica de Chile, specializing in blockchain technologies, digital assets, and decentralized infrastructure.",
          "His work addresses the technical, regulatory, and operational challenges associated with the adoption of blockchain technologies and digital assets. At CROSSWALK, he contributes deep technical expertise in these areas.",
        ],
      },
      {
        name: "Germán Goñi",
        role: "Engineer",
        image: img(`${A}/team/german-goni.webp`, 1200, 1600, "Germán Goñi"),
        focus: "AI Engineering · Systems Architecture",
        bio: [
          "Industrial Engineer Pontificia Universidad Católica de Chile and M.Sc. in Artificial Intelligence (UAI), with experience in technology architecture and the implementation of AI systems.",
          "He specializes in turning technology strategies into operational systems, integrating automation, artificial intelligence, and scalable infrastructure. At CROSSWALK, he connects strategy with implementation.",
        ],
      },
      {
        name: "Ricardo Seguel",
        role: "Engineer",
        image: img(`${A}/team/ricardo-seguel.webp`, 1200, 1600, "Ricardo Seguel"),
        focus: "Cybersecurity · Digital Transformation · Artificial Intelligence",
        bio: [
          "Ph.D. in Information Systems & Innovation from Eindhoven University of Technology (Netherlands), with more than 25 years of experience advising public and private organizations on cybersecurity and digital transformation.",
          "His practice combines academic expertise and implementation experience in complex environments, helping organizations integrate new technologies through both strategic and operational lenses.",
        ],
      },
      {
        name: "Francisco Corona",
        role: "Lawyer",
        image: img(`${A}/team/francisco-corona.webp`, 1200, 1600, "Francisco Corona"),
        focus: "Critical Infrastructure · Mining · Energy · Regulated Industries",
        bio: [
          "Lawyer from the University of Chile with a Master's degree in Natural Resources from the University of Denver. Specialist in mining, energy, and critical infrastructure, with more than 20 years of experience advising national and international organizations operating in highly regulated sectors.",
          "His experience combines infrastructure, technology, and risk management across highly regulated industries. At CROSSWALK, he brings a sector-focused perspective that connects regulation with operations.",
        ],
      },
    ],
  },
  humans: {
    title: ["Responsible", "Innovation"],
    label: "People and Technology",
    summary: "Technology is not adopted in the abstract. It is implemented within organizations, affects processes, and changes how people make decisions. Responsible innovation therefore requires understanding both the technology and the people who will live with it.",
  },
  quote2: {
    text: '"The real danger is not that computers will begin to think like men, but that men will begin to think like computers."',
    author: "Sydney J. Harris.",
    image: img(`${A}/quote-2.webp`, 2000, 1333),
  },
  stories: [
    {
      number: "01",
      title: "Human-Centered Technology",
      paragraphs: ["Systems create greater value when they are designed with the people who use them in mind, the risks they may generate, and the decisions they are intended to support."],
      image: img(`${A}/stories/story1.webp`, 1600, 1600),
    },
    {
      number: "02",
      title: "Responsible Progress",
      paragraphs: ["Innovation does not mean moving forward without control. We help organizations adopt new technologies with clear principles of oversight, transparency, and accountability."],
      image: img(`${A}/stories/story3.webp`, 1600, 1600),
    },
    {
      number: "03",
      title: "Interdisciplinary Thinking",
      paragraphs: ["Important technology challenges are rarely only legal, technical, or operational. They require teams capable of connecting different perspectives and translating them into practical decisions."],
      image: img(`${A}/stories/story2.webp`, 1600, 1600),
    },
    {
      number: "04",
      title: "Understanding Through Creation",
      paragraphs: [
        "What I cannot create, I do not understand.”",
        "— Richard Feynman",
        "This idea reflects the way we work: providing meaningful advice on technology requires more than understanding regulation. It also requires understanding how systems are built, operated, and supervised in practice.",
      ],
      image: img(`${A}/stories/story4.webp`, 1600, 1600),
    },
  ],
  footer: {
    title: "Let's Talk",
    summary: "If there's a problem you've been circling, we'd like to hear about it.",
    placeholders: { name: "Name", email: "Email", message: "Message" },
    submit: "Submit",
    contactLabel: "Our contact Email:",
    email: "cveas@crosswalk.cl",
  },
};
