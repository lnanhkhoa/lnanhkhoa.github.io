// Single source of portfolio content (from lnanhkhoa.github.io, Nov 2026).

export const profile = {
  name: "Khoa Le",
  role: "Senior Full-Stack Developer",
  short: "Senior Full-Stack Dev",
  tagline: "Back-end-first full-stack developer · Node.js, TypeScript, React",
  lede: "Back-end-focused full-stack developer. 7 years building Node.js, TypeScript and React systems — from microservices and GraphQL APIs to the AWS infrastructure behind them.",
  about: [
    "I'm a senior full-stack developer with a strong focus on the back-end. Over the past 7 years I've built production systems for HR, B2B SaaS and insurtech — the kind where reliability and performance matter.",
    "My core stack is Node.js and TypeScript, mostly in microservice architectures — designing APIs, data models and background jobs. On the front-end, I use React to build intuitive interfaces on top of those systems.",
  ],
  whatIDo: ["Back-end API Development", "Microservices Architecture", "Front-end Development", "Code Review & Mentoring"],
  interests: ["System Architecture", "Open Source", "Building systems with AI"],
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
  { k: "Experience", v: "7+ yrs", sub: "since Nov 2018", icon: "hourglass", tint: "#e6efe0" },
  { k: "Companies", v: "5", sub: "VN · SG · HK", icon: "building", tint: "#f6e3d8" },
  { k: "Projects", v: "10+", sub: "4 live side projects", icon: "rocket", tint: "#f8ecc9" },
  { k: "Team lead", v: "1.5+ yrs", sub: "Groove · team of 4–6", icon: "compass", tint: "#dcebe8" },
];

// [year, month]
export const companies = [
  {
    id: "viact", name: "viAct", logo: "assets/companies/viact.webp", color: "#ecc46c",
    blurb: "Hong Kong-based industrial AI company — computer-vision video analytics for workplace safety and EHS compliance.",
    from: [2025, 12], to: null, place: "Remote · Ho Chi Minh City",
    roles: [{
      title: "Senior Full-Stack Developer", meta: "Senior IC · team of 6–8", from: [2025, 12], to: null,
      points: [
        "Shipping full-stack features end-to-end, from API to UI, for viAct's AI-powered video analytics platform",
        "Collaborating with product and AI teams on scenario-based monitoring capabilities",
        "Running code reviews and strengthening testing practices across the team",
      ],
      stack: ["Node.js", "TypeScript", "React", "Python", "PostgreSQL", "RabbitMQ", "MCP Tools", "Claude Code", "AWS", "Docker"],
    }],
  },
  {
    id: "groove", name: "Groove Technology", logo: "assets/companies/groove.svg", color: "#b7cbab",
    blurb: "Vietnam-based software company building enterprise web and mobile products for overseas clients.",
    from: [2022, 1], to: [2025, 5], place: "Remote · Ho Chi Minh City",
    roles: [
      {
        title: "Technical Lead", meta: "Senior Leadership · team of 4–6", from: [2023, 9], to: [2025, 5],
        points: [
          "Led the development of an internal HRM system from scratch, designing its microservices architecture",
          "Defined and enforced coding standards and project structure across the team",
          "Worked with the Product Owner to gather requirements, propose solutions and break features into delivery milestones",
          "Managed database migration and CI/CD with GitHub Actions, deploying to AWS",
        ],
        stack: ["NestJS", "GraphQL", "Vite", "PostgreSQL", "AWS", "GitHub Actions", "Docker", "BullMQ", "Redis"],
      },
      {
        title: "Senior Full-Stack Developer", meta: "Senior IC · team of 5–7", from: [2022, 1], to: [2023, 9],
        points: [
          "Worked closely with stakeholders to gather requirements",
          "Defined and designed GraphQL APIs using KeystoneJS",
          "Built the front-end codebase and implemented core features",
          "Maintained code quality, improved API performance and handled long-running tasks",
        ],
        stack: ["KeystoneJS", "GraphQL", "React", "PostgreSQL", "TailwindCSS", "Docker"],
      },
    ],
  },
  {
    id: "gigacover", name: "Gigacover", logo: "assets/companies/gigacover.png", color: "#dc8a62",
    blurb: "Singapore-based insurtech startup providing embedded B2B2C insurance solutions.",
    from: [2020, 11], to: [2021, 12], place: "On-site · Ho Chi Minh City",
    roles: [{
      title: "Front-end Developer", meta: "Individual Contributor · team of 10", from: [2020, 11], to: [2021, 12],
      points: [
        "Worked in a Scrum team, translating business requirements into technical specifications in sprint planning",
        "Developed mobile UI components from Figma designs, keeping design consistency and responsiveness",
        "Contributed to both web and mobile platforms using React and React Native",
        "Wrote and maintained unit tests to keep features stable",
      ],
      stack: ["React Native", "ReactJS", "Redux", "Saga", "TypeScript"],
    }],
  },
  {
    id: "freelance", name: "Freelancer", logo: null, color: "#9cbfb7",
    blurb: "Independent contractor developing real-time communication applications.",
    from: [2020, 5], to: [2020, 10], place: "On-site · Ho Chi Minh City",
    roles: [{
      title: "Full-Stack Developer", meta: "Individual Contributor · team of 5", from: [2020, 5], to: [2020, 10],
      points: [
        "Worked closely with the client to gather requirements",
        "Built a Slack-like real-time chat application with message threads and reactions",
      ],
      stack: ["ExpressJS", "PostgreSQL", "React Native", "Redux-Saga", "Pusher.js", "Socket.io"],
    }],
  },
  {
    id: "bitis", name: "Biti's", logo: "assets/companies/bitis.svg", color: "#e2cfae",
    blurb: "Vietnam's leading footwear brand with nationwide retail presence.",
    from: [2018, 11], to: [2020, 4], place: "On-site · Ho Chi Minh City",
    roles: [{
      title: "Back-end Developer", meta: "Individual Contributor · team of 5–6", from: [2018, 11], to: [2020, 4],
      points: [
        "Designed database relationships and implemented RESTful APIs for the loyalty system",
        "Implemented background jobs and long-running tasks",
        "Integrated third-party services",
        "Configured servers and load balancing for a scalable system",
      ],
      stack: ["Strapi", "ExpressJS", "MySQL", "MongoDB", "ReactJS", "React Native", "PM2"],
    }],
  },
];

export const work = [
  {
    id: "hrm", name: "Internal HRM System", company: "Groove Technology", role: "Technical Lead", team: "5–6 members",
    period: "Sep 2023 – May 2025", color: "#b7cbab", hook: "0 → 1", hookSub: "built from scratch as tech lead",
    url: "https://ghomehr.groovetechnology.com/",
    summary: "An internal system that streamlined the company's HR operations — employee profiles, leave management, recognition points, a policy Q&A chatbot and performance tracking. It replaced manual processes with a single source of truth for HR data.",
    features: ["Employee profile management", "Onboarding, promotion and offboarding flows", "Leave request and recognition management", "Role-based access control", "Policy Q&A chatbot built on the OpenAI SDK", "Email templates, notifications and approval flows", "Encryption for sensitive data fields", "Background jobs on self-hosted Trigger.dev", "Company announcements"],
    stack: ["KeystoneJS", "NestJS", "GraphQL", "PostgreSQL", "TailwindCSS", "Docker", "Trigger.dev", "OpenAI SDK"],
  },
  {
    id: "marketbase", name: "MarketBase+", company: "Groove Technology", role: "Senior Full-Stack Developer", team: "6 members",
    period: "Sep 2023 – May 2025", color: "#ecc46c", hook: "B2B SaaS", hookSub: "sales data, right on LinkedIn",
    url: "https://www.marketbaseplus.com/",
    summary: "An Australian-owned B2B SaaS platform for sales teams, combining a Chrome extension that overlays contact data on LinkedIn with a web app for managing and exporting B2B data — DMU discovery, technographics and CRM export.",
    features: ["Chrome extension overlaying contact info on LinkedIn profiles", "One-click data export to CRMs like Salesforce", "Decision-making unit mapping for complex account prospecting", "Technographic insights into each company's tech stack"],
    stack: ["KeystoneJS", "Prisma", "ElasticSearch", "ReactJS", "TailwindCSS", "Docker"],
  },
  {
    id: "insurance", name: "Insurance Product", company: "Gigacover", role: "Front-end Developer", team: "8–10 members",
    period: "Nov 2020 – Dec 2021", color: "#9cbfb7", hook: "B2B2C", hookSub: "insurance microsites across SEA",
    url: "https://gigacover.com/",
    summary: "An embedded B2B2C insurance platform for the gig economy, freelancers and platform workers across Southeast Asia. Businesses launch digital insurance microsites — underwriting, KYC, policy issuance and fulfillment — on web and mobile.",
    features: ["Client-launchable insurance microsites", "Products tailored to companies' employees and gig workers"],
    stack: ["ReactJS", "Bootstrap", "React Native", "Redux", "TypeScript"],
  },
  {
    id: "bitis-loyalty", name: "Biti's Loyalty", company: "Biti's", role: "Back-end Developer", team: "5 members",
    period: "Nov 2018 – Apr 2020", color: "#dc8a62", hook: "Loyalty", hookSub: "for Vietnam's leading footwear brand",
    url: "http://bitis.com.vn/pages/bitis-loyalty",
    summary: "A loyalty mobile app for Vietnam's leading footwear brand. Customers tracked purchases, earned points and redeemed rewards during holiday campaigns, in-store and online. The back-end covered RESTful APIs, database design, background jobs and third-party integrations.",
    features: ["Authentication via SMS and social login", "Coupon management", "User and receipt migration from the core system", "Lucky Spin Wheel promotion campaign"],
    stack: ["Strapi", "ExpressJS", "MySQL", "ReactJS", "Nginx", "BullMQ"],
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
  { group: "Back-end", items: ["KeystoneJS", "Node.js", "NestJS", "TypeScript", "Python", "GraphQL", "REST APIs"] },
  { group: "Front-end", items: ["ReactJS", "Next.js", "TailwindCSS", "Shadcn UI"] },
  { group: "Database", items: ["PostgreSQL", "MongoDB"] },
  { group: "Infra & tooling", items: ["Docker", "AWS", "RabbitMQ", "MCP Tools", "Claude Code"] },
];
export const core = ["Node.js", "TypeScript", "ReactJS", "PostgreSQL", "AWS", "Docker"];

// Core stack bars: how many of the 5 companies used it (derived from the stacks above).
export const coreUsage = [
  { name: "React / React Native", match: ["React", "ReactJS", "React Native"], color: "#2c5541" },
  { name: "Node.js (Express, Nest, Keystone)", match: ["Node.js", "ExpressJS", "NestJS", "KeystoneJS", "Strapi"], color: "#c0502a" },
  { name: "PostgreSQL", match: ["PostgreSQL"], color: "#e3ad45" },
  { name: "AWS · Docker", match: ["AWS", "Docker"], color: "#9cbfb7" },
];
