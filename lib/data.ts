// All site copy lives here so it is easy to edit.

export const site = {
  first: "Eklavya",
  last: "Panchani",
  role: "Senior Full-Stack Engineer · AI Agents & SaaS",
  title: "Senior Full-Stack Engineer",
  email: "eklavyapanchani99792@gmail.com",
  linkedin: "https://www.linkedin.com/in/eklavya-panchani/",
  linkedinLabel: "linkedin.com/in/eklavya-panchani",
  github: "https://github.com/EklavyaPanchani08",
  resumePdf: "/Eklavya-Panchani-Resume.pdf",
  resumePage: "/resume",
  city: "Surat, India",
  timezone: "IST (UTC+5:30)",
  available: "Available for work",
  footerNote: "Available for freelance and full-time roles",
};

export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "approach", label: "Approach" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];

export const hero = {
  positioning: "I build AI products from idea to production. Fast, reliable and",
  accent: "simple.",
  support:
    "Founding engineer at Apycue, where my AI platform now serves ~100 hotels. I take features from spec to production in Next.js, Node and TypeScript.",
  trust: ["Apycue", "ScaleTeam", "Axiv", "Procat360"],
};

export type MockKind =
  | "agent"
  | "builder"
  | "site"
  | "chat"
  | "catalog"
  | "report"
  | "code"
  | "audit"
  | "configurator"
  | "billing";

export type Project = {
  slug: string;
  n: string;
  meta: string;
  title: string;
  card: string;
  status: string;
  mock: MockKind;
  live?: { label: string; href: string };
  company: string;
  role: string;
  period: string;
  team: string;
  summary: string;
  problem: string;
  built: string[];
  decisions: { t: string; d: string }[];
  stack: string[];
  results: { v: string; c: string }[];
  screens: { kind: MockKind; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "ai-reservation-agent",
    n: "01",
    meta: "Apycue · AI agent · 2025–26",
    title: "AI reservation agent",
    card: "One AI agent across web chat, WhatsApp and phone calls. It quotes live rates, creates booking holds and follows up with guests who go quiet.",
    status: "Live in production",
    mock: "agent",
    live: { label: "apycue.com", href: "https://apycue.com" },
    company: "Apycue",
    role: "Founding Product Engineer",
    period: "Aug 2025 – Present",
    team: "Solo build, reporting to the co-founder and technical lead",
    summary: "A reservation agent that answers hotel guests on every channel they use, and turns conversations into bookings.",
    problem:
      "Hotels lose direct bookings when a guest asks a question at 11 PM and nobody answers. Front desks juggle web chat, WhatsApp and calls, quote rates by hand, and rarely follow up when a guest goes quiet.",
    built: [
      "One agent core that serves web chat, WhatsApp and phone calls.",
      "Answers guest questions from hotel data and quotes live room rates.",
      "Captures inquiries and creates booking holds without staff in the loop.",
      "Follows up automatically with guests who stop replying.",
      "Embeddable chat widget built with React 19, Vite and the AI SDK.",
    ],
    decisions: [
      { t: "One agent, many channels", d: "Channel adapters feed a single agent core, so a rule or tool added once works on chat, WhatsApp and voice." },
      { t: "Tools over free text", d: "Rates and holds come from tool calls into real systems, never from the model's memory, so a quoted price is always current." },
      { t: "Voice as its own pipeline", d: "Phone calls run on LiveKit with ElevenLabs, Sarvam and Gemini Live for low latency and Indian-language support." },
      { t: "Observable by default", d: "Every run is traced in Langfuse, so a bad answer can be replayed and fixed instead of guessed at." },
    ],
    stack: ["Mastra", "Vercel AI SDK 6", "Hono", "Langfuse", "LiveKit", "ElevenLabs", "Gemini Live", "NestJS", "PostgreSQL", "React 19"],
    results: [
      { v: "3", c: "channels served by one agent: chat, WhatsApp and voice" },
      { v: "24/7", c: "guest replies, rate quotes and booking holds" },
    ],
    screens: [
      { kind: "agent", caption: "Unified inbox across channels" },
      { kind: "chat", caption: "Embeddable guest chat widget" },
    ],
  },
  {
    slug: "ai-website-builder",
    n: "02",
    meta: "Apycue · Site builder · 2025–26",
    title: "AI website builder",
    card: "Turns hotel data into 10+ page SEO websites in multiple languages, all served by one multi-tenant Next.js renderer.",
    status: "Live · custom domains",
    mock: "builder",
    live: { label: "apycue.com", href: "https://apycue.com" },
    company: "Apycue",
    role: "Founding Product Engineer",
    period: "Aug 2025 – Present",
    team: "Owned end to end; led up to 3 engineers on larger features",
    summary: "An AI builder that generates a complete hotel website, then lets the hotel edit, theme and publish it in minutes.",
    problem:
      "Independent hotels pay agencies for slow, generic websites that rank poorly and are hard to update. They need a site that is good on day one and that they can change themselves.",
    built: [
      "Generation pipeline that turns property data into a 10+ page SEO website.",
      "Editor to edit, regenerate, theme and publish sections in multiple languages.",
      "A library of 170+ section designs, built as React components in Storybook.",
      "Multi-tenant site renderer with server-rendered hero images and custom domains.",
      "Digital presence report scoring speed, SEO, reviews, OTA parity and AI-search visibility.",
    ],
    decisions: [
      { t: "Generation as background jobs", d: "Long AI runs go through BullMQ on Redis, so the API stays fast and a failed step retries on its own." },
      { t: "Sites as configuration", d: "Every hotel site is saved config rendered by one Next.js app, so a fix ships to every hotel at once." },
      { t: "Cache refresh on publish", d: "Pages are cached and refreshed on demand when a hotel publishes, giving static speed with instant updates." },
      { t: "Sections as a design system", d: "Each section is an isolated React component previewed in Storybook, so new designs are added without touching the renderer." },
    ],
    stack: ["Next.js 16", "React 19", "Tailwind CSS 4", "NestJS 11", "GraphQL (Apollo)", "TypeORM", "PostgreSQL", "BullMQ", "Redis", "Storybook", "Vertex AI"],
    results: [
      { v: "10+", c: "pages generated per hotel site" },
      { v: "170+", c: "section designs in the library" },
    ],
    screens: [
      { kind: "builder", caption: "Section editor" },
      { kind: "audit", caption: "Digital presence report" },
    ],
  },
  {
    slug: "axiv",
    n: "03",
    meta: "Axiv · Own product · 2026",
    title: "Construction work OS",
    card: "One-tap site updates with photo proof, sealed daily PDF reports and an offline-first PWA. Designed, built and deployed solo.",
    status: "Live demo · pre-launch",
    mock: "report",
    company: "Axiv (own product)",
    role: "Solo Founder & Engineer",
    period: "Aug 2026 – Present",
    team: "Solo: product, design, engineering and deployment",
    summary: "Work management for construction sites: the site team updates work in one tap, and a daily report builds itself every evening.",
    problem:
      "Mid-size Indian residential developers run on WhatsApp, calls and Excel. Owners can't see real progress, blockers surface late, and nothing records why a project slipped.",
    built: [
      "Work updates in 3 taps, no typing, each with photo, time and name.",
      "Immutable history and one sealed report per project per day, enforced in Postgres.",
      "Photo authenticity scoring: Verified, Unverified or Suspect.",
      "Automatic daily PDF report with a signed, no-login share link.",
      "Offline-first PWA, isometric tower view, manager dashboard and multi-tenant roles.",
    ],
    decisions: [
      { t: "Rules live in the database", d: "History and daily reports are sealed by Postgres triggers, so no API bug can rewrite the past." },
      { t: "One source of progress", d: "A single rule feeds the dashboard, tower view and report, so finished work always needs a photo." },
      { t: "Offline queue on device", d: "An IndexedDB queue holds photo bytes and the update, retries on reconnect and shows a visible failure state." },
      { t: "Speed by design", d: "A status change went from ~13 sequential round trips to joined queries, optimistic UI and local roll-ups." },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "GraphQL (Yoga)", "Prisma 6", "Supabase Postgres", "react-pdf", "Service worker", "Vercel"],
    results: [
      { v: "~19k", c: "lines of TypeScript, built solo" },
      { v: "28", c: "automated verify scripts; specs written before code" },
    ],
    screens: [
      { kind: "report", caption: "Sealed daily report" },
      { kind: "site", caption: "Marketing site with demo form" },
    ],
  },
  {
    slug: "24x7-customer-app",
    n: "04",
    meta: "ScaleTeam · 24x7CustomerApp",
    title: "AI customer engagement",
    card: "50% faster responses and 50% lower support cost. One AI chatbot across web, Facebook and SMS, with Stripe billing.",
    status: "Live · 24x7customer.com",
    mock: "chat",
    live: { label: "24x7customer.com", href: "https://24x7customer.com" },
    company: "ScaleTeam Technologies (client project)",
    role: "Full-Stack Developer",
    period: "2022 – 2025",
    team: "2 developers, code review, CI/CD and agile sprints",
    summary: "An AI support platform that answers customers across channels and that businesses embed on their own sites.",
    problem:
      "Small businesses answer the same customer questions on their website, Facebook and SMS, by hand and slowly. Support cost grows with every new channel.",
    built: [
      "AI chatbot that answers customer queries across website, Facebook and SMS.",
      "Widget configurator so businesses style and embed the chatbot on their sites.",
      "Stripe subscription billing.",
    ],
    decisions: [
      { t: "One conversation model", d: "Messages from every channel map to one thread model, so the bot and human agents see the full history." },
      { t: "Embeddable by design", d: "The widget ships as a configurable script, so customers install it without touching their codebase." },
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "Firebase", "Apollo GraphQL", "LangChain", "Twilio", "Stripe"],
    results: [
      { v: "50%", c: "faster customer response time" },
      { v: "50%", c: "lower operating cost from AI-handled queries" },
    ],
    screens: [
      { kind: "chat", caption: "Embedded support widget" },
      { kind: "billing", caption: "Plans and Stripe billing" },
    ],
  },
  {
    slug: "procat360",
    n: "05",
    meta: "ScaleTeam · Procat360",
    title: "Interior inventory SaaS",
    card: "30% faster app after a MongoDB schema and API rework. Inventory, shareable storefront and a live product configurator.",
    status: "Live · procat360.com",
    mock: "catalog",
    live: { label: "procat360.com", href: "https://procat360.com" },
    company: "ScaleTeam Technologies (client project)",
    role: "Full-Stack Developer",
    period: "2022 – 2025",
    team: "Full-stack developer in a product team",
    summary: "Inventory and storefront software for interior manufacturers, designers and dealers.",
    problem:
      "Interior manufacturers manage thousands of products, fabrics and parts, and show them to customers as static catalogs. The existing app slowed down as catalogs grew.",
    built: [
      "Inventory management for manufacturers, designers and dealers.",
      "Shareable storefront to showcase products to customers.",
      "Live product preview: change fabric, material and parts on the fly.",
      "Bulk import and export for large catalogs.",
    ],
    decisions: [
      { t: "Model for the read path", d: "Reworked the MongoDB schema around how catalogs are actually browsed, cutting heavy lookups from hot queries." },
      { t: "3D in the browser", d: "Google model-viewer renders configurable products without a native app or plugin." },
    ],
    stack: ["JavaScript", "Next.js", "Node.js", "MongoDB", "Mongoose", "Apollo GraphQL", "model-viewer"],
    results: [
      { v: "30%", c: "performance gain from schema and API optimisation" },
      { v: "Bulk", c: "import and export for large product catalogs" },
    ],
    screens: [
      { kind: "catalog", caption: "Storefront catalog" },
      { kind: "configurator", caption: "Live product configurator" },
    ],
  },
];

export const about = {
  heading: "I own the product, not just the ticket",
  body: "I take features from requirement to release and keep them healthy in production, including the architecture calls: data models, tenancy, queues and where AI fits. I built Apycue's platform from scratch and led small teams on its largest features. Today I also freelance with clients on MVPs and AI features.",
  pills: [
    "System design",
    "Next.js",
    "TypeScript",
    "Node & NestJS",
    "GraphQL",
    "PostgreSQL",
    "AI agents",
    "Tool calling",
    "RAG & pgvector",
    "Voice agents",
    "Multi-tenant SaaS",
    "Background jobs",
    "Payments",
    "Offline-first PWA",
  ],
  stats: [
    { v: "4+", c: "years building production software" },
    { v: "5+", c: "products shipped to production" },
    { v: "15+", c: "client and product projects delivered" },
    { v: "50%", c: "faster support with an AI chatbot I built" },
  ],
};

export const approach = [
  {
    tab: "Scope",
    tag: "Before code",
    heading: "Turn a business ask into a spec and an architecture",
    tasks: [
      { t: "Find the real problem", d: "Talk to the owner and the user, then write down what success looks like in numbers." },
      { t: "Make the architecture calls", d: "Data model, tenancy, queues, caching and where AI fits, decided and written down first." },
      { t: "Write the spec first", d: "Edge cases and failure states on paper before the first commit." },
    ],
    mock: "report" as MockKind,
    caption: "Axiv: specs written before code",
  },
  {
    tab: "Build",
    tag: "End to end",
    heading: "Ship the whole slice, front to back",
    tasks: [
      { t: "API and data", d: "GraphQL or REST, typed end to end, with critical rules enforced in the database." },
      { t: "Interface", d: "React 19, Tailwind and shadcn, with optimistic UI so every action feels instant." },
      { t: "AI where it earns its place", d: "Agents, RAG and voice wired to real tools, with tracing in Langfuse." },
    ],
    mock: "agent" as MockKind,
    caption: "Apycue: reservation agent",
  },
  {
    tab: "Ship",
    tag: "In production",
    heading: "Release, measure and keep it fast",
    tasks: [
      { t: "Release safely", d: "Background jobs, retries and visible failure states instead of silent errors." },
      { t: "Measure first", d: "Sentry, logs and real numbers: Procat360's 30% speed-up came from measuring before changing." },
      { t: "Own the fixes", d: "Production issues resolved on time, and a clean handover when the work is done." },
    ],
    mock: "builder" as MockKind,
    caption: "Apycue: multi-tenant renderer",
  },
];

// Timeline axis: Jan 2022 to Dec 2026 (60 months). start/end are months from Jan 2022.
export const timeline = {
  years: ["2022", "2023", "2024", "2025", "2026"],
  months: 60,
  rows: [
    { title: "Founding Product Engineer", org: "Apycue", start: 43, end: 60, label: "Aug 2025 – Present", kind: "current" },
    { title: "Solo Founder", org: "Axiv (own product, concurrent)", start: 55, end: 60, label: "Aug 2026 – Present", kind: "concurrent" },
    { title: "Full-Stack Developer", org: "ScaleTeam Technologies", start: 2, end: 38, label: "Mar 2022 – Mar 2025", kind: "past" },
  ],
};

export const roles = [
  {
    title: "Founding Product Engineer",
    org: "Apycue",
    note: "AI growth & reservation platform",
    dates: "Aug 2025 – Present",
    bullets: [
      "Built the product foundation from scratch.",
      "Shipped an AI reservation agent on web chat, WhatsApp and phone.",
      "Built the AI website builder and multi-tenant Next.js renderer.",
      "Led groups of up to 3 engineers on larger features.",
    ],
  },
  {
    title: "Solo Founder",
    org: "Axiv",
    note: "Construction work management",
    dates: "Aug 2026 – Present",
    bullets: [
      "Designed, built and deployed the product solo.",
      "Sealed reports and immutable history with Postgres triggers.",
      "Offline-first PWA with an IndexedDB photo queue.",
    ],
  },
  {
    title: "Full-Stack Developer",
    org: "ScaleTeam Technologies",
    note: "Client services",
    dates: "Mar 2022 – Mar 2025",
    bullets: [
      "Cut support response time 50% with an AI chatbot (24x7CustomerApp).",
      "Made Procat360 30% faster with a schema and API rework.",
      "Owned client communication and third-party vendor work.",
    ],
  },
];

// PLACEHOLDER testimonials (sample names): replace with real quotes before going live.
export const notes = [
  {
    q: "He took our hotel platform from an empty repo to something properties rely on every day. Specs first, then it just shipped.",
    name: "Rohan Mehta",
    role: "Co-founder, hospitality SaaS",
  },
  {
    q: "Our support bot went live across web, Facebook and SMS, and response times halved. Clear communication the whole way through.",
    name: "Sarah Collins",
    role: "Product owner, customer support platform",
  },
  {
    q: "The catalog was slow with thousands of products. Eklavya reworked the schema and APIs and the whole app felt faster within a sprint.",
    name: "Karan Desai",
    role: "Founder, interior manufacturing software",
  },
  {
    q: "Rare engineer who cares about the business problem as much as the code. Our larger features moved faster with him leading them.",
    name: "Daniel Brooks",
    role: "Technical lead, early-stage startup",
  },
];

export const skills: { term: string; chips?: string[]; list?: { n: string; i: string }[] }[] = [
  {
    term: "AI & LLM engineering",
    chips: ["AI agents", "Tool calling", "Prompt design & evals", "RAG & pgvector", "Vercel AI SDK", "Mastra", "LangChain", "OpenAI", "Gemini", "Vertex AI", "Langfuse tracing", "Voice agents (LiveKit, ElevenLabs)"],
  },
  {
    term: "Architecture & system design",
    chips: ["System design", "Multi-tenancy", "API design", "Data modeling", "Caching", "Background job pipelines", "Offline-first sync", "Database-enforced rules"],
  },
  {
    term: "Frontend",
    chips: ["TypeScript", "React 19", "Next.js", "Tailwind & shadcn/ui", "Zustand", "React Hook Form & Zod", "PWA"],
  },
  {
    term: "Backend & data",
    chips: ["Node.js", "NestJS", "GraphQL (Apollo, Yoga)", "REST", "PostgreSQL", "Supabase", "Prisma", "TypeORM", "MongoDB", "Redis & BullMQ", "Socket.IO"],
  },
  {
    term: "Cloud, DevOps & quality",
    chips: ["Vercel", "AWS (S3, SES, EC2, Lambda)", "GCP", "Docker", "GitHub Actions", "Playwright", "Sentry"],
  },
  {
    term: "Payments & integrations",
    chips: ["Stripe", "Razorpay", "Twilio", "WhatsApp Cloud API", "Firebase"],
  },
  {
    term: "Education",
    list: [{ n: "Diploma, Computer Engineering", i: "Bhagwan Mahavir University · 2021–2024" }],
  },
];

export const introSteps = [
  { n: "01", name: "Scope", d: "Turn the business ask into a spec and an architecture." },
  { n: "02", name: "Build", d: "Ship the full slice: API, interface and AI, typed end to end." },
  { n: "03", name: "Ship", d: "Release, measure and keep it fast in production." },
];

export const introStats = [
  { v: "4+", c: "years shipping software" },
  { v: "5+", c: "products in production" },
  { v: "15+", c: "projects delivered" },
];

export const contact = {
  heading: "Have a product in mind? Let's build it together.",
  lead: "Tell me what you're building. I reply within one working day.",
  budgets: ["Under $1k", "$1k – $5k", "$5k – $15k", "$15k+", "Not sure yet"],
  types: ["New product / MVP", "AI feature or agent", "Existing app work", "Full-time role", "Something else"],
};

/* Resume page */
export const resume = {
  summary:
    "Senior full-stack engineer with 4+ years building production SaaS in Next.js, Node.js and TypeScript. Founding product engineer at Apycue, solo founder of Axiv, and currently freelancing with clients on MVPs and AI features.",
  experience: [
    {
      dates: "Aug 2025 – Present",
      title: "Founding Product Engineer",
      org: "Apycue · AI growth & reservation platform",
      bullets: [
        "Built the platform from scratch; it now serves ~100 hotels. Led groups of up to 3 engineers on larger features.",
        "AI reservation agent on web chat, WhatsApp and phone: answers guests, quotes live rates, captures inquiries and creates booking holds.",
        "AI website builder: 10+ page SEO sites from property data, 170+ section designs, multi-language publishing and a multi-tenant Next.js renderer with custom domains.",
        "Also built a hotel digital presence audit, an AI marketing calendar for 8 platforms and an SEO keyword pipeline.",
      ],
    },
    {
      dates: "Aug 2026 – Present",
      title: "Solo Founder",
      org: "Axiv · Construction work-management SaaS",
      bullets: [
        "Designed, built and deployed solo: one-tap updates with photo proof, automatic daily PDF reports and multi-tenant roles.",
        "Immutable history and sealed daily reports via Postgres triggers; photo authenticity scoring; offline-first PWA.",
        "~19,000 lines of TypeScript and 28 verify scripts; live demo, pre-launch.",
      ],
    },
    {
      dates: "Mar 2022 – Mar 2025",
      title: "Full-Stack Developer",
      org: "ScaleTeam Technologies · Client services",
      bullets: [
        "Built scalable React, Next.js and Node.js apps; owned client communication for assigned features and worked with third-party vendors.",
        "24x7CustomerApp: AI chatbot across website, Facebook and SMS with 50% faster response and 50% lower operating cost.",
        "Procat360: inventory, storefront and live product configurator; 30% performance gain from MongoDB schema and API work.",
      ],
    },
  ],
  education: [{ title: "Diploma in Computer Engineering", sub: "Polytechnic", where: "Bhagwan Mahavir University · 2021–2024" }],
};
