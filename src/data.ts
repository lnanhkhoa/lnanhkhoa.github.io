// Single source of portfolio content (from lenguyenanhkhoa-cv.pdf, Nov 2026).

export const profile = {
  name: "Khoa Le",
  short: "Senior Full Stack Eng",
  tagline: "Full stack engineer · TypeScript, Node.js, NestJS, React, GraphQL",
  about: [
    "I'm a senior full stack engineer. Over the past 8 years I've built production systems for AI video analytics, HR, B2B SaaS and insurtech — web and mobile applications, backend services and SaaS products where reliability and performance matter.",
    "My core stack is TypeScript, Node.js, NestJS, React and GraphQL — microservices, asynchronous processing, relational databases and AWS deployments. I combine hands-on engineering with technical leadership, API design and delivery ownership, and I build AI features too: chatbots, RAG pipelines and locally hosted models.",
  ],
  whatIDo: ["Back-end & API Design", "Microservices Architecture", "Front-end Development", "AI Chatbots & RAG", "Technical Leadership"],
  interests: ["System Architecture", "Open Source", "AI & Agent Development"],
  email: "lnanhkhoa303@gmail.com",
  phone: "+84 39 996 4550",
  phoneHref: "tel:+84399964550",
  location: "Ho Chi Minh City, Vietnam",
  timezone: "GMT+7 — overlaps with APAC & European mornings",
  languages: "English · Vietnamese",
  openTo: ["Full-time remote", "Onsite / hybrid in Ho Chi Minh City"],
  links: {
    github: "https://github.com/lnanhkhoa/",
    linkedin: "https://www.linkedin.com/in/lnanhkhoa/",
    resume: "https://lnanhkhoa.github.io/2026-khoale-resume.pdf",
  },
};

export const stats = [
  { k: "Experience", v: "8+ yrs", sub: "since Nov 2018", icon: "hourglass", tint: "#e6efe0" },
  { k: "Companies", v: "4", sub: "VN · SG · HK", icon: "building", tint: "#f6e3d8" },
  { k: "Projects", v: "10+", sub: "4 live side projects", icon: "rocket", tint: "#f8ecc9" },
  { k: "Team lead", v: "1.5+ yrs", sub: "Groove · team of 4–6", icon: "compass", tint: "#dcebe8" },
];

// [year, month]
export const companies = [
  {
    id: "viact", name: "viAct", logo: "assets/companies/viact.webp", color: "#ecc46c",
    blurb: "Hong Kong-based industrial AI company building computer-vision video analytics for workplace safety and EHS compliance across construction, manufacturing and industrial sites.",
    from: [2025, 11], to: [2026, 11], place: "Remote · Ho Chi Minh City",
    roles: [{
      title: "Senior Full Stack Developer", meta: "Senior IC · team of 6–8", from: [2025, 11], to: [2026, 11],
      points: [
        "Developed full-stack features end-to-end — from NestJS and Golang backend services to React front-end interfaces — for viAct's AI-powered video analytics platform, partnering closely with product and AI teams on scenario-based safety monitoring",
        "Built and maintained real-time video streaming and asynchronous messaging workflows using RTSP, MQTT and RabbitMQ to convert existing CCTV feeds into actionable safety alerts",
        "Engineered AI chatbot interfaces and MCP (Model Context Protocol) integrations for AI tooling, enabling operators to query safety events and platform workflows in natural language",
        "Integrated locally hosted open-weight LLMs with Ollama and vLLM to support private, on-premise and low-latency AI inference pipelines",
        "Implemented end-to-end subscription and payment workflows with Stripe, covering checkout flows, billing states and webhook synchronization",
        "Contributed to architecture reviews, code reviews and testing practices across a 6–8 engineer team to keep core platform releases reliable",
      ],
      stack: ["NestJS", "Golang", "TypeScript", "React", "MongoDB", "PostgreSQL", "MySQL", "Prisma", "RabbitMQ", "MQTT", "RTSP", "MCP", "Ollama", "vLLM", "Stripe", "AWS", "Docker"],
    }],
  },
  {
    id: "groove", name: "Groove Technology", logo: "assets/companies/groove.webp", color: "#b7cbab",
    blurb: "Vietnam-based software engineering company building enterprise web, mobile and SaaS products for overseas clients.",
    from: [2022, 1], to: [2025, 7], place: "Remote · Ho Chi Minh City",
    roles: [
      {
        title: "Technical Lead", meta: "Leadership · team of 4–6", from: [2023, 9], to: [2025, 7],
        points: [
          "Led a 4–6-person engineering team from 0 → 1 on Groove's internal HRM system — owning requirements refinement, technical architecture, API design, task breakdown, code reviews and delivery milestones with the PO",
          "Architected NestJS GraphQL microservices with Apollo Federation and PostgreSQL to centralize employee profiles, onboarding/promotion/offboarding flows, leave management, recognition points and role-based access control",
          "Built an AI-powered company policy Q&A chatbot using the OpenAI SDK and a custom RAG pipeline on PostgreSQL + pgvector for accurate semantic document retrieval",
          "Implemented asynchronous background processing, email templates and multi-step approval notifications with BullMQ and Redis, along with field-level encryption for sensitive HR records",
          "Managed database schema migrations and automated AWS CI/CD deployment pipelines with GitHub Actions to keep releases consistent and repeatable",
        ],
        stack: ["NestJS", "TypeScript", "GraphQL", "Apollo Federation", "PostgreSQL", "pgvector", "OpenAI SDK", "RAG", "BullMQ", "Redis", "AWS", "GitHub Actions"],
      },
      {
        title: "Senior Full Stack Developer", meta: "Senior IC · team of 5–7", from: [2022, 1], to: [2023, 9],
        points: [
          "Designed GraphQL APIs with KeystoneJS and built React front-end features for MarketBase+, an Australian B2B sales intelligence SaaS platform with a Chrome extension overlaying contact data on LinkedIn",
          "Delivered core product capabilities for B2B contact discovery, decision-making unit (DMU) mapping, technographic insights and one-click CRM exports while improving API performance and long-running background tasks",
          "Worked across Prisma ORM, Elasticsearch, Docker and AWS in a cross-functional engineering team, and contributed to Moorr — coordinating web and mobile feature integration with an Australia-based backend team",
        ],
        stack: ["KeystoneJS", "TypeScript", "GraphQL", "React", "Prisma", "Elasticsearch", "Stripe", "Docker", "AWS"],
      },
    ],
  },
  {
    id: "gigacover", name: "Gigacover", logo: "assets/companies/gigacover.webp", color: "#dc8a62",
    blurb: "Singapore-based insurtech startup providing embedded B2B2C insurance solutions for gig-economy and platform workers across Southeast Asia.",
    from: [2020, 10], to: [2021, 12], place: "On-site · Ho Chi Minh City",
    roles: [{
      title: "Front-end Developer", meta: "Individual Contributor · team of 10", from: [2020, 10], to: [2021, 12],
      points: [
        "Collaborated in a 10-person Scrum team, translating product and insurance business requirements into clear technical specifications during sprint planning",
        "Built reusable, responsive UI components from Figma designs across client-launchable digital insurance microsites covering underwriting, KYC, policy issuance and fulfillment",
        "Developed and maintained customer-facing features across both web and mobile applications using React, React Native, Redux and TypeScript",
        "Wrote and maintained unit tests and partnered closely with backend engineers on API contracts to keep purchase and policy management flows stable across releases",
      ],
      stack: ["React Native", "React", "Redux", "TypeScript", "Node.js", "ExpressJS", "NestJS", "PostgreSQL", "MySQL", "Stripe"],
    }],
  },
  {
    id: "bitis", name: "Biti's", logo: "assets/companies/bitis.webp", color: "#e2cfae",
    blurb: "Vietnam's leading footwear brand with a nationwide retail presence across physical stores and e-commerce.",
    from: [2018, 11], to: [2020, 4], place: "On-site · Ho Chi Minh City",
    roles: [{
      title: "Back-end Developer", meta: "Individual Contributor · team of 5–6", from: [2018, 11], to: [2020, 4],
      points: [
        "Designed relational database schemas and RESTful APIs using Express.js, Strapi and MySQL to power Biti's customer loyalty platform across in-store and online channels",
        "Built authentication flows (SMS verification and social login), purchase point tracking, coupon management and holiday campaign mechanics including the Lucky Spin Wheel",
        "Implemented asynchronous background jobs, third-party service integrations and automated data migration pipelines for legacy customer and receipt records",
        "Configured Nginx reverse proxying and PM2 process load balancing for production deployments to maintain stability during high-traffic promotional campaigns",
      ],
      stack: ["Strapi", "ExpressJS", "MySQL", "React", "React Native", "Nginx", "PM2"],
    }],
  },
];

type WorkItem = {
  id: string; name: string; company: string; role: string; team: string;
  period?: string; color: string; hook: string; hookSub: string; url?: string;
  logo: string; logoBleed?: boolean; // logoBleed: full-bleed app icon, shown edge to edge
  summary: string; features: string[]; stack: string[];
};

export const work: WorkItem[] = [
  {
    id: "viact", name: "Vision AI Platform", company: "viAct", role: "Senior Full Stack Developer", team: "6–8 members",
    period: "Nov 2025 – Nov 2026", color: "#9fd0d8", hook: "Vision AI", hookSub: "scenario-based safety monitoring",
    url: "https://www.viact.ai/", logo: "assets/projects/viact.webp",
    summary: "A computer-vision video analytics platform for workplace safety and EHS compliance. It turns existing CCTV feeds into scenario-based AI monitoring with real-time alerts for construction, manufacturing and industrial sites. I built full-stack features across the platform with the product and AI teams.",
    features: ["Scenario-based AI monitoring built with the product and AI teams", "Real-time safety alerts from CCTV video analytics", "Video and messaging workflows over RTSP, MQTT and RabbitMQ", "AI chatbots on locally hosted models with Ollama and vLLM", "MCP integrations for AI tooling", "End-to-end payment workflows with Stripe"],
    stack: ["NestJS", "Golang", "TypeScript", "React", "MongoDB", "PostgreSQL", "MySQL", "Prisma", "RabbitMQ", "MQTT", "RTSP", "MCP", "Ollama", "vLLM", "Stripe", "AWS", "Docker"],
  },
  {
    id: "hrm", name: "Internal HRM System", company: "Groove Technology", role: "Technical Lead", team: "4–6 members",
    color: "#b7cbab", hook: "0 → 1", hookSub: "built from scratch as tech lead",
    url: "https://ghomehr.groovetechnology.com/", logo: "assets/projects/ghome-hr.webp",
    summary: "An internal system that streamlined the company's HR operations — employee profiles, leave management, recognition points, a policy Q&A chatbot and performance tracking. It replaced manual processes with a single source of truth for HR data.",
    features: ["NestJS GraphQL microservices with Apollo Federation", "Employee profile management", "Onboarding, promotion and offboarding flows", "Leave request and recognition management", "Role-based access control", "Policy Q&A chatbot with a custom RAG pipeline on OpenAI + pgvector", "Email templates, notifications and approval flows", "Background jobs and notifications on BullMQ + Redis", "Encryption for sensitive data fields", "Company announcements"],
    stack: ["NestJS", "GraphQL", "Apollo Federation", "PostgreSQL", "pgvector", "BullMQ", "Redis", "OpenAI SDK", "RAG", "AWS", "GitHub Actions"],
  },
  {
    id: "marketbase", name: "MarketBase+", company: "Groove Technology", role: "Senior Full Stack Developer", team: "6 members",
    color: "#ecc46c", hook: "B2B SaaS", hookSub: "sales data, right on LinkedIn",
    url: "https://www.marketbaseplus.com/", logo: "assets/projects/marketbase.svg",
    summary: "An Australian-owned B2B SaaS platform for sales teams, combining a Chrome extension that overlays contact data on LinkedIn with a web app for managing and exporting B2B data — DMU discovery, technographics and CRM export.",
    features: ["Chrome extension overlaying contact info on LinkedIn profiles", "One-click data export to CRMs like Salesforce", "Decision-making unit mapping for complex account prospecting", "Technographic insights into each company's tech stack", "Contact data backed by a data-accuracy guarantee"],
    stack: ["KeystoneJS", "GraphQL", "Prisma", "Elasticsearch", "React", "Docker", "AWS"],
  },
  {
    id: "moorr", name: "Moorr", company: "Groove Technology", role: "Front-end Developer", team: "1-year engagement",
    color: "#a8bfd6", hook: "Fintech", hookSub: "personal finance & property investment",
    url: "https://apps.apple.com/au/app/moorr-money-property-invest/id1601360465", logo: "assets/projects/moorr.webp", logoBleed: true,
    summary: "An Australian all-in-one app by Integrated Pathways for personal finance, wealth tracking and property investment, on mobile and web. I contributed to its development, coordinating mobile feature development and front-end–back-end integration with an Australia-based backend engineering team.",
    features: ["Financial snapshot and goal setting on a central timeline (MyGoals)", "Property investment management and market research (MyPROPERTY, MyRESEARCH)", "Budgeting, spend tracking and bill reminders (MoneySMARTS)", "Wealth tracking with historical charts (WealthTRACKER)", "Transaction tracking and categorisation", "Feature development coordinated with an Australia-based backend team"],
    stack: [],
  },
  {
    id: "insurance", name: "Insurance Product", company: "Gigacover", role: "Front-end Developer", team: "8–10 members",
    period: "Oct 2020 – Dec 2021", color: "#9cbfb7", hook: "B2B2C", hookSub: "insurance microsites across SEA",
    url: "https://gigacover.com/", logo: "assets/projects/gigacover.webp",
    summary: "An embedded B2B2C insurance platform for the gig economy, freelancers and platform workers across Southeast Asia. Businesses launch digital insurance microsites — underwriting, KYC, policy issuance and fulfillment — on web and mobile.",
    features: ["Client-launchable insurance microsites", "Products tailored to companies' employees and gig workers"],
    stack: ["React", "React Native", "Redux", "TypeScript"],
  },
  {
    id: "bitis-loyalty", name: "Biti's Loyalty", company: "Biti's", role: "Back-end Developer", team: "5 members",
    period: "Nov 2018 – Apr 2020", color: "#dc8a62", hook: "Loyalty", hookSub: "for Vietnam's leading footwear brand",
    url: "http://bitis.com.vn/pages/bitis-loyalty", logo: "assets/companies/bitis.webp",
    summary: "A customer loyalty platform for Vietnam's leading footwear brand. Customers tracked purchases, earned points and redeemed rewards during holiday campaigns, in-store and online. The back-end covered REST APIs, database design, background jobs and third-party integrations.",
    features: ["Authentication via SMS and social login", "Coupon management", "Customer and receipt migration from the core system", "Lucky Spin Wheel promotion campaign", "Nginx + PM2 load balancing for deployment"],
    stack: ["Strapi", "ExpressJS", "MySQL", "React", "React Native", "Nginx", "PM2"],
  },
];

export const lab = [
  {
    id: "nobita", name: "Nobita's House 3D", year: 2026, img: "assets/lab/nobita-cover.jpg", color: "#b7cbab",
    blurb: "An interactive 3D diorama of Nobita's house and the suburb around it — four times of day, night lighting with fireflies, and six animated characters to meet.",
    stack: ["React 19", "TypeScript", "Three.js", "React Three Fiber", "Drei", "Zustand"],
    live: "https://nobita-house.vercel.app/", code: "https://github.com/lnanhkhoa/nobita-house-3d",
    category: "Interactive 3D · Fan project",
    overview: "A familiar childhood place, rebuilt as a neighbourhood you can explore in the browser. The scene brings together Nobita's house, neighbouring streets and the vacant lot, with camera controls and character interactions rather than a fixed illustration.",
    features: [
      "Orbit, zoom and pan around the house, crossroads and neighbouring lots.",
      "Switch between dawn, morning, sunset and night, with lit windows, street lamps and fireflies after dark.",
      "Meet six rigged, animated characters through camera fly-ins and character cards.",
      "Open the character studio to explore animation clips with playback and turntable controls.",
    ],
    notes: "Keeping the floor plan, house geometry and room viewpoints tied to the same data avoids maintaining separate versions of the building for the diorama and editor.",
    noteLabel: "One house, one source of truth",
    status: "Live · Non-commercial fan project",
    focus: "Procedural 3D, camera interaction & asset pipeline",
    challenge: "Make the house feel like a place, not an isolated model. The neighbourhood needs enough detail to be recognisable, while the camera, room views and character controls must stay usable without a 3D editor's interface.",
    decisions: [
      { title: "Build from the floor plan", body: "The browser generates both storeys from measured plan data: rooms, walls, openings, furniture and roofs. The diorama and house editor share that geometry instead of shipping two independently maintained houses." },
      { title: "Treat the camera as navigation", body: "Selecting a character moves the camera to their live position and opens an info card. Inside the house, room views use fixed standing positions with look-around controls, so dragging does not carry the camera through walls." },
      { title: "Separate the asset and runtime work", body: "Characters move through reference images, image-to-3D, Mixamo rigging and Blender cleanup before GLB compression. The diorama, character studio and editor load as separate page chunks rather than carrying every scene at once." },
    ],
    outcome: "The project is available as an explorable neighbourhood, a character-animation studio and a house editor. Time-of-day presets, rain, interior views and character interactions turn the scene into several small experiences rather than a single rendered shot.",
    gallery: [
      { src: "assets/lab/nobita-morning.jpg", width: 1600, height: 900, alt: "Six Doraemon characters gathered outside Nobita's house in the morning diorama", caption: "The neighbourhood diorama · Morning light and the character roster" },
      { src: "assets/lab/nobita-studio.jpg", width: 1600, height: 900, alt: "Doraemon in the character studio with animation and playback controls", caption: "Character studio · A dedicated space for exploring animation clips" },
    ],
    sources: [
      { label: "Project README", url: "https://github.com/lnanhkhoa/nobita-house-3d#readme" },
      { label: "Architecture & technical notes", url: "https://github.com/lnanhkhoa/nobita-house-3d/blob/HEAD/docs/tech-stack.md" },
    ],
    disclaimer: "Non-commercial fan project. Doraemon and related characters belong to their respective rights holders.",
  },
  {
    id: "cities", name: "Cities Diorama", year: 2026, img: "assets/lab/cities-cover.jpg", color: "#9cbfb7",
    blurb: "Miniature 3D dioramas of 13 world cities framed like collectible posters — live local weather, city-local time of day and PNG poster export.",
    stack: ["React 19", "TypeScript", "Three.js", "React Three Fiber", "Open-Meteo", "Vite"],
    live: "https://city-diorama.vercel.app/", code: "https://github.com/lnanhkhoa/city-diorama",
    category: "Creative coding · Generative scenes",
    overview: "A collection of miniature cities, each composed on a display plinth and framed like a collectible travel poster. Architecture, streets, water and moving details give each place its own identity; real weather and local time make the scene feel connected to the city outside.",
    features: [
      "Explore 13 cities, including Hanoi, Ho Chi Minh City, Paris, Tokyo and New York.",
      "Live Open-Meteo weather changes rain, snow, fog and the appearance of city surfaces.",
      "Follow each city's local time or pin the lighting and weather in a shareable URL.",
      "Save the current view as a 1080 × 1350 PNG poster or share a link to the scene.",
    ],
    notes: "Weather is part of the scene, not just a badge. Rain changes surface gloss, snow changes coverage, and local time changes the lights; a single environment state keeps the poster and the city in agreement.",
    noteLabel: "Data should change the experience",
    status: "Live · Open-source experiment",
    focus: "Procedural modelling, live data & browser rendering",
    challenge: "Give 13 cities their own silhouette without building 13 unrelated renderers. Switching cities, fetching weather and exporting a poster also need to work together without losing the current scene while the next one loads.",
    decisions: [
      { title: "Share the construction kit, not the composition", body: "Each city has its own scene module, built from shared primitives, materials, trees, paths and a display plinth. Sculptural forms that do not fit simple primitives are baked offline into compact meshes in the source." },
      { title: "Keep weather and time independent", body: "Open-Meteo conditions and each city's local clock drive the atmosphere and surfaces. Either can be pinned in the URL. If live weather is unavailable, the app labels its fallback as Typical instead of presenting it as a live reading." },
      { title: "Spend rendering work where it is visible", body: "Static geometry merges by material, city modules load lazily and neighbouring cities are prefetched. Adaptive pixel ratio responds to frame pacing, while reduced-motion preferences turn off rotation, traffic and particles." },
    ],
    outcome: "A single browser app supports all 13 cities, keyboard and touch navigation, a searchable city picker, weather and lighting controls, shareable views and 1080 × 1350 PNG poster export.",
    gallery: [
      { src: "assets/lab/cities-hanoi.jpg", width: 1440, height: 900, alt: "Hanoi miniature with landmarks, live temperature and poster save controls", caption: "Hanoi · A procedural city framed as a live-weather travel poster" },
      { src: "assets/lab/cities-picker.jpg", width: 1440, height: 900, alt: "Searchable picker listing 13 cities with their weather and local times", caption: "City picker · Search, local clocks and weather across the collection" },
    ],
    sources: [
      { label: "Project README & architecture", url: "https://github.com/lnanhkhoa/city-diorama#readme" },
      { label: "City authoring guide", url: "https://github.com/lnanhkhoa/city-diorama/blob/HEAD/docs/city-authoring.md" },
    ],
    disclaimer: null,
  },
  {
    id: "theta", name: "Theta Movies", year: 2025, img: "assets/lab/theta-cover.jpg", color: "#dc8a62",
    blurb: "A Netflix-inspired movie discovery prototype — swipeable carousels, genre search, detail pages and a personal “My List” interface.",
    stack: ["Next.js 16", "React 19", "TypeScript", "TailwindCSS v4", "Shadcn UI", "Radix UI"],
    live: "https://theta-cinema.vercel.app/", code: "https://github.com/lnanhkhoa/movie-hub",
    category: "Front-end · Movie discovery",
    overview: "A cinematic browsing interface for exploring films and TV shows. The project focuses on the journey from a carousel to a title's details, with genre browsing, search and a consistent dark visual system across desktop and touch screens.",
    features: [
      "Browse movies and TV shows in horizontal, touch-friendly carousels.",
      "Explore dedicated title pages, genre views and collections.",
      "Explore a personal My List interface backed by mock user state in the repository.",
      "Responsive layouts built with shadcn/ui and Radix UI components.",
    ],
    notes: "A convincing interface is not the same as a production service. The repository's mock sign-in and local watchlist state are useful for exploring the UI, but are not production authentication or a streaming backend.",
    noteLabel: "Keep the prototype boundary clear",
    status: "Live · Front-end prototype",
    focus: "Responsive catalogue UI & component design",
    challenge: "Build a consistent discovery experience across a large hero, dense poster rows, search and title pages. The interface needs to feel cinematic on a wide screen without making horizontal browsing awkward on a phone.",
    decisions: [
      { title: "Let the content lead", body: "A featured title anchors the home page; horizontal rows group the rest of the catalogue into trending, popular and top-rated selections. Poster artwork, metadata and a restrained dark theme carry the hierarchy." },
      { title: "Reuse a small component system", body: "Next.js App Router organises the page routes. React components, Radix UI primitives and shadcn/ui provide the interface pieces, with Tailwind v4's CSS-first theme keeping colours and styling consistent." },
      { title: "Model user flows without claiming a backend", body: "The repository uses mock catalogue data and a mock AuthProvider. Its user and watchlist state persist in localStorage. The public demo focuses on browsing, and some play and list actions are disabled; it is not a production streaming or OAuth service." },
    ],
    outcome: "A published movie-discovery prototype with a cinematic landing view, touch-friendly catalogue rows and routes for title details, genres, collections and search. Its scope is the front-end experience, not content delivery or account infrastructure.",
    gallery: [
      { src: "assets/lab/theta-home.jpg", width: 1440, height: 900, alt: "Theta Movies home page with an Interstellar hero and film metadata", caption: "Featured title · Artwork, synopsis and metadata establish the cinematic direction" },
      { src: "assets/lab/theta-browse.jpg", width: 1440, height: 900, alt: "Theta Movies catalogue showing horizontal rows of film posters", caption: "Catalogue browsing · Poster-led rows for discovering the next title" },
    ],
    sources: [
      { label: "Project README", url: "https://github.com/lnanhkhoa/movie-hub#readme" },
      { label: "Auth & watchlist implementation", url: "https://github.com/lnanhkhoa/movie-hub/blob/HEAD/src/lib/auth-context.tsx" },
    ],
    disclaimer: null,
  },
  {
    id: "phatdat", name: "Nhà Xe Phát Đạt", year: 2025, img: "assets/lab/phatdat-cover.jpg", color: "#ecc46c",
    blurb: "Booking site for a family-run limousine bus line, HCMC ⇄ La Gi — schedules, fares, fleet gallery and a quick booking form with call-back confirmation.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "next-intl"],
    live: "https://nhaxephatdat.com/", code: null,
    category: "Web application · Local business",
    overview: "A booking and information website for a family-run limousine service between Ho Chi Minh City and La Gi. The page puts departure times, pickup locations and contact options close to the booking flow, so passengers can plan a trip without hunting through separate pages.",
    features: [
      "Browse departure schedules for both directions of the HCMC ⇄ La Gi route.",
      "Submit a quick booking request for call-back confirmation by the operator.",
      "Explore the limousine fleet and interior gallery before travelling.",
      "Find pickup information, frequently asked questions, phone and Zalo contact options.",
    ],
    notes: "The form collects a booking request, not a paid or confirmed ticket. Keeping the call-back step explicit sets the right expectation and leaves confirmation with the operator.",
    noteLabel: "Match the service, not a generic checkout",
    status: "Live · Business website",
    focus: "Passenger information & booking-request experience",
    challenge: "Help passengers choose the right direction, date and departure before contacting the operator. The two ends of the route have different pickup arrangements, so that information needs to appear near the booking flow rather than being hidden in a footer.",
    decisions: [
      { title: "Put the trip details before the request", body: "Direction tabs separate the two schedules. The form brings together the travel date, departure time, seat count and optional pickup address, alongside the passenger's name and phone number." },
      { title: "Explain the handoff to the operator", body: "The page says the operator will call to confirm the request. Phone and Zalo remain visible alternatives, so the website supports the existing service instead of requiring every passenger to use a self-service checkout." },
      { title: "Answer practical questions on the same page", body: "Fleet and interior photos sit alongside route details and an FAQ. Pickup guidance distinguishes the fixed Ho Chi Minh City meeting point from the La Gi pickup area, reducing ambiguity before the passenger sends a request." },
    ],
    outcome: "A public website brings the HCMC ⇄ La Gi schedules, fleet, pickup information, contact channels and booking-request form into one place. The source repository is private; this case study describes the public passenger experience rather than unverified backend details.",
    gallery: [
      { src: "assets/lab/phatdat-home.jpg", width: 1440, height: 900, alt: "Phat Dat limousine website with fleet photography, service information and contact actions", caption: "Service overview · Fleet photography and direct booking and contact actions" },
      { src: "assets/lab/phatdat-booking.jpg", width: 1440, height: 900, alt: "Phat Dat booking-request form with route, date, departure, seat count and pickup fields", caption: "Booking request · Trip details and an explicit call-back confirmation step" },
    ],
    sources: [
      { label: "Public passenger website", url: "https://www.nhaxephatdat.com/vi" },
    ],
    disclaimer: null,
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Golang"] },
  { group: "Back-end", items: ["NestJS", "ExpressJS", "KeystoneJS", "Django", "GraphQL"] },
  { group: "Front-end", items: ["React", "Next.js", "React Native", "Tailwind CSS", "Zustand"] },
  { group: "Data & search", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch"] },
  { group: "Architecture & messaging", items: ["Microservices", "BullMQ", "RabbitMQ", "MQTT", "Redis Streams"] },
  { group: "Cloud & DevOps", items: ["AWS", "Docker", "GitHub Actions", "Nginx"] },
  { group: "AI & agents", items: ["Agno", "Vercel AI SDK", "RAG", "MCP", "Ollama", "vLLM"] },
];
export const core = ["TypeScript", "NestJS", "React", "GraphQL", "PostgreSQL", "AWS"];

// Stack usage per company (derived from the role stacks above). `core` rows also feed the Overview bars.
export const stackUsage = [
  { name: "TypeScript", match: ["TypeScript"], color: "#5b7c99" },
  { name: "React / React Native", match: ["React", "React Native"], color: "#2c5541", core: true },
  { name: "Redux/Zustand", match: ["Redux"], color: "#8c5a7a" },
  { name: "Node.js (Express, Nest, Keystone, Strapi)", match: ["Node.js", "ExpressJS", "NestJS", "KeystoneJS", "Strapi"], color: "#c0502a", core: true },
  { name: "Golang", match: ["Golang"], color: "#4a9fb5" },
  { name: "GraphQL · Apollo Federation", match: ["GraphQL", "Apollo Federation"], color: "#b4467a" },
  { name: "PostgreSQL / MySQL / MongoDB · Prisma ORM", match: ["PostgreSQL", "MySQL", "MongoDB", "Prisma"], color: "#e3ad45", core: true },
  { name: "Elasticsearch", match: ["Elasticsearch"], color: "#7a8f5a" },
  { name: "Redis · BullMQ", match: ["Redis", "BullMQ"], color: "#2f8f9d" },
  { name: "RabbitMQ · MQTT", match: ["RabbitMQ", "MQTT"], color: "#dc8a62" },
  { name: "AI / LLM (OpenAI, RAG, Ollama, vLLM, MCP)", match: ["OpenAI SDK", "RAG", "pgvector", "Ollama", "vLLM", "MCP"], color: "#6b5a9c" },
  { name: "Stripe payments", match: ["Stripe"], color: "#7c6fd6" },
  { name: "AWS · Docker", match: ["AWS", "Docker"], color: "#9cbfb7", core: true },
  { name: "GitHub Actions CI/CD", match: ["GitHub Actions"], color: "#3f6f6a" },
  { name: "Nginx · PM2", match: ["Nginx", "PM2"], color: "#a3b07a" },
];
