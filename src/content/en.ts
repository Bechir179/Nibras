/**
 * All English copy for the site. Keep every visible string here so the site
 * can be translated into French and Arabic by adding sibling files.
 *
 * Accuracy rules: no invented clients, figures, dates or achievements.
 * The first product is at concept stage and must always be labelled as such.
 */
export const en = {
  meta: {
    siteTitle: "Nibras: AI and secure software for African businesses",
    siteDescription:
      "Nibras is a technology company in Nouakchott, Mauritania, building AI, software and security solutions that help businesses make better decisions with their own data.",
  },
  nav: {
    home: "Home",
    about: "About",
    whatWeDo: "What we do",
    solutions: "Solutions",
    approach: "Approach",
    contact: "Contact",
    menu: "Menu",
    close: "Close menu",
    skip: "Skip to content",
  },
  status: {
    concept: "In development · concept stage",
  },
  home: {
    eyebrow: "Technology company · Nouakchott, Mauritania",
    title: "Clearer decisions from the data businesses already have.",
    intro:
      "Nibras builds AI, software and security solutions for companies in Mauritania and across Africa. We start from real operational problems such as purchasing, stock and planning, and turn existing records into practical recommendations.",
    ctaPrimary: "Explore our solutions",
    ctaSecondary: "Contact us",
    areasTitle: "Three disciplines, one goal",
    areasIntro:
      "Useful AI needs well-built software around it, and both need to be secure. We work across all three.",
    productEyebrow: "Our first product",
    productTitle: "AI Inventory Intelligence",
    productText:
      "A planned platform for distributors and wholesalers that forecasts demand, flags stock risks and suggests what to reorder, starting from the Excel and CSV files they already use.",
    productLink: "Read about the project",
    principlesTitle: "How we intend to work",
    principles: [
      {
        title: "Problem first",
        text: "We start with a decision a business struggles with, not with a technology looking for a use.",
      },
      {
        title: "Built for local reality",
        text: "Spreadsheets, paper records, intermittent connectivity and long import lead times are design inputs, not obstacles.",
      },
      {
        title: "Secure by default",
        text: "Business data is sensitive. Protection and clear data agreements are part of every product from the first version.",
      },
    ],
    closingTitle: "Building something with data in Mauritania?",
    closingText:
      "We are looking for distributors, wholesalers and partners who want to shape our first product with us.",
  },
  areas: [
    {
      key: "ai",
      title: "Artificial Intelligence",
      short: "Forecasting, decision support and practical AI for everyday business choices.",
      problems: [
        "Predicting demand when history lives in scattered spreadsheets",
        "Spotting unusual patterns in sales, stock or transactions",
        "Turning raw records into clear, explained recommendations",
      ],
      approach:
        "We favour models that can be explained and checked against a business's own history, and we keep a human in charge of the final decision.",
    },
    {
      key: "software",
      title: "Software Engineering",
      short: "Business applications, digital platforms and automation of repetitive work.",
      problems: [
        "Manual reporting that takes hours every week",
        "Data trapped in files that different people edit separately",
        "Processes that depend on one person remembering every step",
      ],
      approach:
        "Simple, web-based tools that work on a phone, import existing files and fit the way teams already work.",
    },
    {
      key: "security",
      title: "Cybersecurity",
      short: "Security-conscious development, data protection and AI-assisted security.",
      problems: [
        "Protecting commercial data shared with software providers",
        "Meeting obligations under Mauritania's personal-data law (Law No. 2017-020)",
        "Detecting suspicious activity before it becomes costly",
      ],
      approach:
        "Encryption, access control and data minimisation are built in from the start, and clients keep control of their data.",
    },
  ],
  about: {
    title: "About Nibras",
    lead:
      "Nibras (نبراس) means “lamp” in Arabic. We chose the name for what we want to do: shed light on the decisions businesses make every day.",
    introTitle: "Who we are",
    intro: [
      "Nibras is an early-stage technology company started in Nouakchott by a team of four. We work at the meeting point of artificial intelligence, software engineering and cybersecurity.",
      "We are at the beginning. Our first product, AI Inventory Intelligence, is in the concept and research stage, and we are speaking with businesses to understand their needs before we build.",
    ],
    missionTitle: "Mission",
    mission:
      "Help businesses adopt technology that is useful, reliable and secure, starting with the decisions that cost them the most when they go wrong.",
    visionTitle: "Vision",
    vision:
      "A Mauritanian technology company that builds trusted AI products for businesses across Africa, and eventually beyond.",
    valuesTitle: "Values",
    values: [
      { title: "Innovation", text: "We use new techniques when they solve a real problem better, not for their own sake." },
      { title: "Reliability", text: "Tools that give consistent, checkable results, and say clearly when they are uncertain." },
      { title: "Security", text: "Our clients' data is theirs. We protect it and use it only for the purpose agreed." },
      { title: "Practical impact", text: "We measure success by better decisions and saved time, not by features shipped." },
    ],
    originsTitle: "From Nouakchott, for Africa",
    origins:
      "Many businesses in Mauritania and the wider region run on spreadsheets, notebooks and experience. Most AI tools are designed elsewhere for companies with large IT teams. We want to build for the businesses around us first, in their languages and with their constraints, and then take what works to other African markets.",
  },
  whatWeDo: {
    title: "What we do",
    lead:
      "Nibras works in three connected areas. Below are the problems we aim to solve in each. Our first product draws on all three; other services will be developed step by step.",
    problemsLabel: "Problems we aim to solve",
    approachLabel: "How we approach it",
    note:
      "Nibras is an early-stage company. These areas describe our focus and long-term direction; our current work is concentrated on our first product.",
  },
  solutions: {
    title: "Solutions and projects",
    lead:
      "Our first project is AI Inventory Intelligence. It is not yet available: we are researching the problem with distributors and building a first prototype.",
    problemTitle: "The problem",
    problem: [
      "Distributors and wholesalers decide every week what to buy, how much and when. These decisions are often made from memory or a quick look at the shelves.",
      "Ordering too little means stockouts and lost sales. Ordering too much ties up cash and storage, and some goods expire. For imported goods, long lead times make every mistake more expensive.",
    ],
    forTitle: "Who it is for",
    forList: ["Distributors", "Wholesalers", "Importers"],
    forNote: "Starting with food, consumer goods and cosmetics businesses in Nouakchott.",
    featuresTitle: "What it is designed to do",
    features: [
      {
        title: "Demand forecasting",
        text: "Estimate sales per product for the coming weeks, taking seasonality and local calendar effects such as Ramadan and Tabaski into account.",
      },
      {
        title: "Stockout and overstock risk",
        text: "Flag products likely to run out before the next delivery, and products sitting in stock for too long.",
      },
      {
        title: "Unusual stock movements",
        text: "Highlight movements that don't match the usual pattern, which may point to errors or losses.",
      },
      {
        title: "Replenishment recommendations",
        text: "Suggest what to reorder, how much and by when, based on supplier lead times. The user stays in control of the final order.",
      },
    ],
    dataTitle: "Starting with existing data",
    data:
      "No new system is needed to begin. The first version is designed to work from Excel or CSV exports of sales, stock and purchase history, the files many businesses already keep.",
    stepsTitle: "Where the project stands",
    steps: [
      { label: "Problem research", state: "now", text: "Interviews with distributors and wholesalers in Nouakchott." },
      { label: "Data prototype", state: "now", text: "Testing forecasting methods on sample sales histories." },
      { label: "Pilot", state: "next", text: "Testing with a small group of volunteer businesses." },
      { label: "First version", state: "later", text: "Released once the pilot shows it is useful." },
    ],
    stateLabels: { now: "In progress", next: "Planned", later: "Later" },
    pilotTitle: "Interested in being a pilot business?",
    pilotText:
      "If you run a distribution or wholesale business and would like to help shape the product, we would like to hear from you.",
    pilotCta: "Get in touch",
  },
  approach: {
    title: "Our approach",
    lead: "A simple, repeatable process. Each step ends with something the client can check.",
    steps: [
      {
        title: "Understand the business problem",
        text: "We start with conversations: which decision is hard, what it costs when it goes wrong, and who makes it.",
      },
      {
        title: "Analyse data and requirements",
        text: "We look at the data that exists, how clean it is, and what constraints apply: budget, connectivity, language, regulation.",
      },
      {
        title: "Design and develop the solution",
        text: "We build the simplest version that answers the problem, with security and data protection designed in.",
      },
      {
        title: "Deploy, evaluate and improve",
        text: "We measure results against how things were done before, collect feedback and improve in short cycles.",
      },
    ],
    commitmentsTitle: "What clients can expect",
    commitments: [
      "Plain-language explanations of how recommendations are made",
      "A written agreement on how data is used, stored and deleted",
      "Results measured against the client's own baseline",
    ],
  },
  contact: {
    title: "Contact",
    lead:
      "Whether you are a business with a planning problem, a potential partner or someone who wants to collaborate, we would be glad to hear from you.",
    inquiryTitle: "Business inquiries",
    inquiryList: [
      "Joining the AI Inventory Intelligence pilot",
      "Partnerships and collaboration",
      "Discussing a data or software problem in your business",
    ],
    detailsTitle: "Details",
    location: "Location",
    email: "Email",
    social: "Follow us",
    form: {
      name: "Full name",
      email: "Email address",
      company: "Company (optional)",
      topic: "Subject",
      topics: ["Pilot programme", "Partnership", "General inquiry"],
      message: "Message",
      consent: "I agree that Nibras may use these details to reply to my message.",
      submit: "Send message",
      sending: "Sending…",
      success: "Thank you. Your message has been sent and we will reply by email.",
      mailtoNote: "Your email app will open with the message ready to send.",
      failure: "The message could not be sent. Please try again or write to us by email.",
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        message: "Please write a message of at least 20 characters.",
        consent: "Please confirm so we can reply.",
      },
      required: "Required",
    },
  },
  footer: {
    tagline: "AI, software and security for businesses in Mauritania and across Africa.",
    company: "Company",
    explore: "Explore",
    rights: "All rights reserved.",
    stage: "Nibras is an early-stage company. Products described on this site are in development.",
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type Dictionary = Widen<typeof en>;
