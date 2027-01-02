// All site copy lives here. Every claim is backed by a repository, a live
// link, or a fact Daniel confirmed. Add no numbers, clients or testimonials
// that cannot be checked.

export const site = {
  name: "Daniel Ayele",
  url: "https://daniel-ayele.vercel.app",
  email: "danielayele077@gmail.com",
  location: "Addis Ababa, Ethiopia",
  links: {
    github: "https://github.com/dansev7",
    linkedin: "https://www.linkedin.com/in/daniel-ayele7",
    telegram: "https://t.me/Danaye_7",
  },
  resume: "/daniel-ayele-resume.pdf",
  description:
    "Full-stack engineer in Addis Ababa working in React, ASP.NET Core, Node.js and PostgreSQL. Hospital, banking and clinic systems, from schema to screen.",
};

export type Project = {
  id: string;
  num: string;
  name: string;
  type: string;
  role: string;
  desc: string;
  stack: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
  image?: { src: string; width: number; height: number };
  problem: string[];
  built: string[];
  engineering: [string, string][];
  proof: string[];
  builtWith?: string;
  visual: "clinical" | "clinic" | "delivery" | "learning" | "stock";
  highlights?: [string, string][];
};

export type Experience = {
  date: string;
  role: string;
  company: string;
  items: string[];
};

// The four layers of the system explorer in the hero.
export const layers: { name: string; tech: string; proof: string }[] = [
  {
    name: "Interface",
    tech: "React, Next.js, TypeScript, Flutter, React Native",
    proof:
      "Dense clinical screens in EthioHIMS, and a clinic site in three languages that patients use on their phones.",
  },
  {
    name: "API and rules",
    tech: "ASP.NET Core, Node.js and Express, JWT sign-in, Chapa verification",
    proof:
      "The server sets every price and checks every payment. In Go Delivery an order counts as paid only after the server has asked Chapa.",
  },
  {
    name: "Data",
    tech: "PostgreSQL, EF Core, hand-written SQL, migrations, Supabase",
    proof:
      "One patient record shared by every hospital department, and scripts that carry legacy records across.",
  },
  {
    name: "Operations",
    tech: "Automated tests, GitHub Actions, Docker Compose, Linux, backups",
    proof:
      "2,782 backend tests run on every change to EthioHIMS, with hourly and nightly backups and a restore drill.",
  },
];

// Six steps, in order. Each one names something a visitor can check in the work above.
export const process: [string, string][] = [
  [
    "Understand the problem",
    "Start with the people at each desk and the records they keep today. In a hospital that means registration, triage, the laboratory, the pharmacy and the cashier.",
  ],
  [
    "Write the requirements",
    "A written specification per module: screens, rules, reports and what is out of scope. EthioHIMS has 34 of them in their own repository.",
  ],
  [
    "Design the data and the architecture",
    "Schema first. Then decide what only the server may do, which is anything about prices, payments and permissions.",
  ],
  [
    "Build in small reviewed changes",
    "On large systems an AI coding agent writes much of the code to the specification. I review every change and merge only what I would sign.",
  ],
  [
    "Test on every change",
    "Automated tests run in CI before anything merges: 2,782 backend cases in EthioHIMS, 128 API cases in Go Delivery.",
  ],
  [
    "Deploy and look after it",
    "Docker, CI, scheduled backups and a restore drill. A known-issues list ships with every handover.",
  ],
];

export const aiNote =
  "The Dr. Admikew site was written entirely by hand. EthioHIMS and the Go Delivery rebuild were built with Claude as a coding agent, and their commit histories show it.";

// Where the work was done. Names only: no logos, no figures beyond those Daniel confirmed.
export const credibility: [string, string][] = [
  [
    "Commercial Bank of Ethiopia",
    "Internet banking and soft token, since December 2025",
  ],
  ["National ID Ethiopia (Fayda)", "Card print portal backend, 2023 to 2024"],
  ["Dr. Admikew Medical Center", "Live clinic site with booking and payment"],
  ["EthioHIMS", "Hospital information system, sole developer"],
];

// Core tools are the ones used on production or client systems. "Also" lists tools used on smaller projects.
export const expertise: {
  area: string;
  core: string[];
  also: string[];
  where: string;
}[] = [
  {
    area: "Frontend engineering",
    core: ["React", "Next.js", "TypeScript"],
    also: ["Tailwind CSS", "JavaScript"],
    where:
      "Clinical screens in EthioHIMS, the bank’s Next.js web client, a clinic site in three languages.",
  },
  {
    area: "Backend engineering",
    core: ["ASP.NET Core (C#)", "Node.js and Express"],
    also: ["Django", "REST API design"],
    where:
      "Internet banking backend, the EthioHIMS API, the National ID card print portal, the Go Delivery API.",
  },
  {
    area: "Mobile development",
    core: ["Flutter", "React Native (Expo)"],
    also: [],
    where:
      "The bank’s mobile app and soft token in Flutter. Go Delivery’s customer and rider apps in Expo.",
  },
  {
    area: "Databases and data design",
    core: ["PostgreSQL", "Entity Framework Core"],
    also: ["Supabase", "SQLite and Turso", "Hand-written SQL"],
    where:
      "One patient record shared by every hospital department. Fifteen hand-written migrations in Go Delivery.",
  },
  {
    area: "Delivery and operations",
    core: ["Docker", "GitHub Actions", "Git"],
    also: ["Linux servers", "Vercel"],
    where:
      "CI on every change, Docker Compose deployment, and hourly and nightly backups for EthioHIMS.",
  },
  {
    area: "Architecture and security",
    core: ["Clean Architecture", "JWT sign-in", "Payment verification"],
    also: ["Multi-factor authentication", "Role-based access"],
    where:
      "Four-project Clean Architecture in EthioHIMS. Chapa payments verified on the server. MFA in internet banking.",
  },
];

export const about: string[] = [
  "I am a full-stack engineer in Addis Ababa. I studied computer science at the University of Gondar and have worked on identity, banking and healthcare software since 2023.",
  "The projects on this page share a habit. The data model and the rules come first, the server owns anything to do with money or permissions, and a change is finished when its tests pass.",
];

// Remote working, stated as facts a hiring manager can check.
export const remote: [string, string][] = [
  [
    "Time zone",
    "UTC+3 all year. 09:00 in Berlin is 10:00 or 11:00 here, and 09:00 in New York is 16:00 or 17:00.",
  ],
  [
    "Working alone",
    "Sole developer on the hospital system and the clinic site, from requirements to deployment.",
  ],
  [
    "Working in a team",
    "Part of the engineering team that built the bank’s internet banking, and sprint work with senior engineers at National ID.",
  ],
  [
    "Writing things down",
    "EthioHIMS has a separate documentation repository with 34 module specifications.",
  ],
];

export const services: [string, string][] = [
  [
    "Business web applications",
    "Dashboards, stock and sales systems, booking systems and admin panels, from the database to the screen.",
  ],
  [
    "Clinic and hospital software",
    "Patient-facing sites with booking and payment, and internal systems for departments that need to share one record.",
  ],
  [
    "Chapa payment integration",
    "Checkout added to an existing website or app, with payments verified on the server before an order counts as paid.",
  ],
  [
    "Mobile applications",
    "Android and iOS apps in React Native or Flutter, with the API behind them.",
  ],
];

export const projects: Project[] = [
  {
    id: "ethiohims",
    highlights: [
      ["2,782", "backend test cases"],
      ["136", "frontend test files"],
      ["34", "module specifications"],
    ],
    role: "Sole developer: requirements, data model, backend, frontend, tests and deployment.",
    num: "01",
    name: "EthioHIMS",
    type: "Hospital information system",
    desc: "One system for a hospital's whole patient journey, from registration and triage to pharmacy, billing and national reporting.",
    stack:
      "ASP.NET Core 10 · EF Core · PostgreSQL · React 19 · TypeScript · Docker",
    tags: ["Healthcare", "Full-stack", "Enterprise"],
    proof: [
      "About 380,000 lines across backend, frontend and tests, excluding generated migrations.",
      "2,782 backend test cases and 136 frontend test files.",
      "1,433 commits between August and December 2026.",
      "Usage figures are not published because the system belongs to the hospital’s operations.",
    ],
    problem: [
      "A hospital runs on many desks that have to agree with each other: registration, triage, the consulting room, the laboratory, radiology, the pharmacy and the cashier. When each desk keeps its own records, patients repeat themselves, charges go missing and reports for the health ministry are assembled by hand.",
      "Off-the-shelf systems rarely fit Ethiopian practice. Dates follow the Ethiopian calendar, the clock is read on a 12-hour local convention, and reporting follows national formats.",
    ],
    built: [
      "EthioHIMS is a single web application that follows the patient through the building. Each department has its own screens, and all of them read and write the same record.",
      "It covers registration, triage, outpatient and inpatient care, the operating room, laboratory, radiology, pharmacy, cashier and billing, with printed documents and statutory reporting on top.",
      "I am the only developer. I wrote the specifications, designed the data model and module boundaries, and built the backend, the React frontend, the tests and the deployment.",
      "A separate documentation repository holds 34 module specifications and the architecture decision records the code refers to.",
    ],
    engineering: [
      [
        "Clean Architecture in four projects: Domain, Application, Infrastructure and Api",
        "Clinical and billing rules stay in plain C# that can be tested without a database or a web server.",
      ],
      [
        "PostgreSQL through Entity Framework Core",
        "Constraints, concurrency and migrations are tested against a real PostgreSQL, and SQLite keeps local setup free of configuration.",
      ],
      [
        "React 19 and TypeScript with hand-built components",
        "Dense clinical screens need exact control over layout, keyboard use and printing.",
      ],
      [
        "JWT sign-in with a per-account security stamp checked on every request",
        "Changing a password or a role takes effect at once instead of waiting for a token to expire.",
      ],
    ],
    builtWith:
      "Built with Claude as a coding agent on most commits. I plan each module, direct the work and merge what passes review and tests.",
    visual: "clinical",
  },
  {
    id: "dr-admikew",
    role: "Freelance developer: public site, staff admin panel and API, then fifteen months of maintenance.",
    num: "02",
    name: "Dr. Admikew Medical Center",
    type: "Clinic website, booking and admin",
    desc: "A public site in three languages where patients book and pay for appointments, with an admin panel for the clinic’s staff.",
    stack: "React · Node.js · Express · Supabase · Chapa · i18next",
    tags: ["Live product", "Payments", "Multilingual"],
    link: "https://dradmikewmedcenter.com",
    linkLabel: "Visit live site",
    image: { src: "/work/dr-admikew.png", width: 1907, height: 936 },
    problem: [
      "Dr. Admikew Medical and Surgical Center in Jigjiga needed patients to find its services and doctors and to book a visit without phoning the front desk.",
      "Its patients read English, Amharic or Somali, and most reach the site on a phone.",
    ],
    built: [
      "The public site presents services, service areas, doctors and special offers in English, Amharic and Somali. A patient chooses a service, books an appointment and pays through Chapa, then receives a PDF invoice.",
      "Staff sign in to a separate admin panel to manage appointments, patients, doctors, departments, services, coupons and contact messages.",
      "I built all three parts: the public site, the admin panel and the Express API, and I have maintained them across 123 commits over fifteen months.",
    ],
    engineering: [
      [
        "Two React apps, one for patients and one for staff",
        "The public site stays small and fast, and admin code never ships to patients.",
      ],
      [
        "Express API in front of Supabase (PostgreSQL)",
        "Payment checks, invoices and email run on the server, where keys stay out of the browser.",
      ],
      [
        "Chapa for payment",
        "It is the payment method the clinic’s patients already use.",
      ],
      [
        "Translation files per language",
        "The clinic can correct wording in one language without touching the others.",
      ],
    ],
    proof: [
      "Live and in use by the clinic.",
      "Three languages: English, Amharic and Somali.",
      "123 commits over fifteen months of delivery and maintenance.",
    ],
    builtWith: "Written by hand, without an AI coding agent.",
    visual: "clinic",
  },
  {
    id: "go-delivery",
    role: "Author: designed and wrote the original, then directed and reviewed the 2026 rebuild.",
    num: "03",
    name: "Go Delivery",
    type: "Food delivery platform",
    desc: "A delivery service for Addis Ababa: a customer website and app, a rider app, and dashboards for restaurants and the office, on one API.",
    stack: "Node.js · Express 5 · PostgreSQL · React 19 · TypeScript · Expo",
    tags: ["Open source", "Multi-app", "Payments"],
    link: "https://github.com/dansev7/Go-Delivery",
    linkLabel: "Explore on GitHub",
    image: { src: "/work/go-delivery-website.webp", width: 1500, height: 948 },
    problem: [
      "A delivery service has four kinds of user who each need a different tool: the customer ordering, the restaurant cooking, the rider carrying and the office watching for trouble.",
      "My first version, written at university, worked on a good day. It trusted the price and the payment status sent by the phone, which no real service can do.",
    ],
    built: [
      "One API serves six apps. Customers order on a website or a phone app and see when the food will arrive before they pay. Restaurants follow live orders, riders take the best delivery first, and the office handles refunds, payouts and complaints.",
      "The server decides every price and counts an order as paid only after it has asked Chapa.",
      "I designed and wrote the original five-app project. In December 2026 I rebuilt it with an AI coding agent, setting the goals for each milestone and reviewing and merging each pull request.",
    ],
    engineering: [
      [
        "PostgreSQL with hand-written SQL and 15 migrations",
        "Order and payment queries are easy to read, index and measure.",
      ],
      [
        "One Express API for all six apps",
        "Rules about prices, payments and permissions live in one place.",
      ],
      [
        "Payment verified on the server with Chapa",
        "A phone can claim anything. Only the payment provider knows whether money moved.",
      ],
      [
        "AI assistant that reads and explains, never acts",
        "It can answer questions about dishes or sales, and it cannot order, refund or approve. Everything works without an AI key.",
      ],
    ],
    proof: [
      "128 API test cases and 17 website tests, run in CI on Node 22, 24 and 26 against PostgreSQL.",
      "Six apps on one API: website, customer app, rider app, restaurant dashboard, office dashboard and the API itself.",
      "Demo data only. The restaurants, people and orders in the screenshots are made up.",
    ],
    builtWith:
      "The December 2026 rebuild was written with Claude as a coding agent. The commit history shows it openly.",
    visual: "delivery",
  },
  {
    id: "tibeb-kids",
    role: "Author: curriculum structure, data model, games and parent dashboard.",
    num: "04",
    name: "Tibeb Kids",
    type: "Early-learning app",
    desc: "A learning app for young children with English letters, numbers and Amharic fidel, plus a dashboard for parents.",
    stack: "Next.js 16 · TypeScript · Drizzle ORM · SQLite · Turso · PWA",
    tags: ["Education", "PWA", "Offline-first"],
    link: "https://github.com/dansev7/Tibeb_Kids",
    linkLabel: "Explore on GitHub",
    problem: [
      "Good early-learning apps exist for English. Very few teach the Amharic fidel, and fewer still do both in one place for a child who is starting school in two languages.",
    ],
    built: [
      "Tibeb Kids has three worlds: ABC Garden for English letters and early words, Number Farm for counting and sequences, and Fidel Village for the Amharic script. Each world is a ladder of short game levels.",
      "The app remembers which items a child gets wrong and brings them back at growing intervals. Parents get a dashboard, settings and a voice studio for recording prompts in a familiar voice.",
      "I designed the curriculum structure, the data model and the games, and built the whole app in 69 commits over twelve days.",
    ],
    engineering: [
      [
        "Leitner spaced repetition with five boxes",
        "A correct answer moves an item up a box and a wrong one sends it back to the start, which suits very young learners.",
      ],
      [
        "SQLite locally and Turso in the cloud, through Drizzle ORM",
        "The same schema runs on a laptop with no setup and keeps progress across devices when deployed.",
      ],
      [
        "Offline queue and installable PWA",
        "A child's session should not stop because the connection did.",
      ],
    ],
    proof: [
      "Three worlds, including 15 phonics and early-word levels added in a second phase.",
      "About 15,000 lines of TypeScript.",
    ],
    visual: "learning",
  },
  {
    id: "jotun-paint",
    role: "Freelance developer: database schema, application and reports.",
    num: "05",
    name: "JOTUN Paint stock system",
    type: "Stock and sales management",
    desc: "An inventory, sales and purchasing system for a paint business, with suppliers, low-stock levels and reports that export to Excel.",
    stack: "React 19 · Vite · Tailwind CSS · Supabase (PostgreSQL) · Recharts",
    tags: ["Client work", "Inventory", "Reports"],
    problem: [
      "A paint shop sells the same product in many bases and pack sizes, and prices change often. Keeping stock, sales and purchases in separate notebooks or sheets makes it hard to know what is on the shelf and what a sale actually earned.",
    ],
    built: [
      "One web application for products and their bases, stock in and stock out, sales, purchases and suppliers. Every movement is a transaction that starts as pending and is then completed or cancelled.",
      "A dashboard shows stock levels and sales at a glance. Reports cover sales, purchases and stock status, with export to Excel.",
      "I designed the database schema and built the application over 33 commits between August 2025 and February 2026.",
    ],
    engineering: [
      [
        "Price and stock kept per product and base",
        "The same paint in a different base is a different shelf item, with its own price and minimum stock level.",
      ],
      [
        "One transactions table for sales, purchases, stock in and stock out",
        "Stock levels change when a transaction is completed, so a pending order does not distort the shelf count.",
      ],
      [
        "Supabase for PostgreSQL and sign-in",
        "A small business gets a hosted database and authentication without a server to look after.",
      ],
    ],
    proof: [
      "About 9,100 lines of React.",
      "33 commits between August 2025 and February 2026.",
      "Private repository, because the code belongs to the client. No screenshots are published for the same reason.",
    ],
    visual: "stock",
  },
];
export const experiences: Experience[] = [
  {
    date: "December 2025 — Present",
    role: "Full-Stack Engineer",
    company:
      "Commercial Bank of Ethiopia · Internet Banking, Digital Product Delivery",
    items: [
      "Co-developed the bank's in-house Internet Banking system from scratch: ASP.NET Core backend, Next.js web client and Flutter mobile app with multi-factor authentication.",
      "It serves 500K+ customers and has processed ETB 1.2 trillion in transactions.",
      "Built a soft-token mobile application in Flutter together with its full backend.",
    ],
  },
  {
    date: "Since April 2025",
    role: "Freelance developer",
    company:
      "Dr. Admikew Medical Center · EthioTech Leaders · JOTUN Paint · FevEventDecor",
    items: [
      "Built and maintain a trilingual clinic website with booking, Chapa payment and an admin panel.",
      "Built a Django multi-site generator for EthioTech Leaders that turns form input into complete websites.",
      "Built a stock and sales system for a paint business and a marketing site for an event decorator.",
    ],
  },
  {
    date: "July 2023 — March 2024",
    role: "Web Developer",
    company: "National ID Ethiopia (Fayda)",
    items: [
      "Built the backend of the National ID card print portal in Node.js, Express and PostgreSQL, with Chapa payment, EthioPost delivery sync and order tracking.",
      "Built the Events page and shipped interface updates for the official National ID website.",
      "Worked in agile sprints with senior engineers on identity management problems.",
    ],
  },
];
