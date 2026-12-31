// All site copy lives here. Every claim below is backed by a repository,
// a live link, or something Daniel stated himself. Do not add numbers,
// clients or testimonials that cannot be checked.

export const site = {
  name: "Daniel Ayele",
  nameFidel: "ዳንኤል አየለ",
  role: "Full-stack engineer",
  url: "https://daniel-ayele.vercel.app",
  location: "Addis Ababa, Ethiopia (UTC+3)",
  email: "danielayele077@gmail.com",
  links: {
    github: "https://github.com/dansev7",
    linkedin: "https://www.linkedin.com/in/daniel-ayele7",
    telegram: "https://t.me/Danaye_7",
  },
  headline:
    "I build software for hospitals, banking and small businesses in Ethiopia.",
  intro:
    "Full-stack engineer working in React, ASP.NET Core, Node.js and PostgreSQL. I take a system from the database to the screen a nurse, a cashier or a customer uses, and I am open to remote roles and freelance contracts.",
};

export type Proof = "Live site" | "Public code" | "Case study";

export type Project = {
  slug: string;
  name: string;
  kind: string;
  oneLine: string;
  stack: string[];
  proof: Proof[];
  period: string;
  role: string;
  status: string;
  links: { label: string; href: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  extraImages?: { src: string; alt: string; width: number; height: number }[];
  problem: string[];
  solution: string[];
  myRole: string[];
  architecture: { choice: string; why: string }[];
  challenges: { title: string; body: string }[];
  results: string[];
  howBuilt: string;
};

export const projects: Project[] = [
  {
    slug: "ethiohims",
    name: "EthioHIMS",
    kind: "Hospital information system",
    oneLine:
      "One system for a hospital's whole patient journey, from registration and triage to pharmacy, billing and national reporting.",
    stack: ["ASP.NET Core 10", "EF Core", "PostgreSQL", "React 19", "TypeScript", "Docker"],
    proof: ["Case study"],
    period: "August 2026 to present",
    role: "Sole developer",
    status: "In active development for a hospital in Ethiopia. The code is private.",
    links: [],
    problem: [
      "A hospital runs on many desks that have to agree with each other: registration, triage, the consulting room, the laboratory, radiology, the pharmacy and the cashier. When each desk keeps its own records, patients repeat themselves, charges go missing and reports for the health ministry are assembled by hand.",
      "Off-the-shelf systems rarely fit Ethiopian practice. Dates follow the Ethiopian calendar, the clock is read on a 12-hour local convention, and reporting follows national formats.",
    ],
    solution: [
      "EthioHIMS is a single web application that follows the patient through the building. Each department has its own screens, and all of them read and write the same record.",
      "It covers registration, triage, outpatient and inpatient care, the operating room, laboratory, radiology, pharmacy, cashier and billing, with printed documents and statutory reporting on top.",
    ],
    myRole: [
      "I am the only developer. I wrote the specifications, designed the data model and module boundaries, and built the backend, the React frontend, the tests and the deployment.",
      "A separate documentation repository holds 34 module specifications and the architecture decision records the code refers to.",
    ],
    architecture: [
      {
        choice: "Clean Architecture in four projects: Domain, Application, Infrastructure and Api",
        why: "Clinical and billing rules stay in plain C# that can be tested without a database or a web server.",
      },
      {
        choice: "PostgreSQL through Entity Framework Core",
        why: "Constraints, concurrency and migrations are tested against a real PostgreSQL, and SQLite keeps local setup free of configuration.",
      },
      {
        choice: "React 19 and TypeScript with hand-built components",
        why: "Dense clinical screens need exact control over layout, keyboard use and printing.",
      },
      {
        choice: "JWT sign-in with a per-account security stamp checked on every request",
        why: "Changing a password or a role takes effect at once instead of waiting for a token to expire.",
      },
      {
        choice: "Docker Compose locally, Linux services in production, with hourly and nightly backups and a restore drill",
        why: "A hospital cannot lose a day of records, and a backup only counts once a restore has been rehearsed.",
      },
    ],
    challenges: [
      {
        title: "Keeping one large codebase correct",
        body: "The backend has 2,782 automated test cases and a load-test project, and the frontend has 136 test files. Continuous integration runs them on every change.",
      },
      {
        title: "Talking to laboratory machines and imaging",
        body: "Listeners receive results from blood-count, chemistry and hormone analyzers, and the system integrates with a PACS server for radiology images.",
      },
      {
        title: "Moving off the old system",
        body: "Migration scripts carry legacy records across, with pre-deployment checks that run before each release.",
      },
      {
        title: "Saying what is built and what is planned",
        body: "The project README lists what runs today separately from what the architecture plans for, so nobody mistakes an intention for a feature.",
      },
    ],
    results: [
      "About 380,000 lines across backend, frontend and tests, excluding generated migrations.",
      "2,782 backend test cases and 136 frontend test files.",
      "1,433 commits between August and December 2026.",
      "Usage figures are not published because the system belongs to the hospital's operations.",
    ],
    howBuilt:
      "Built with Claude as a coding agent on most commits. I plan each module, direct the work and merge what passes review and tests.",
  },
  {
    slug: "dr-admikew-medical-center",
    name: "Dr. Admikew Medical Center",
    kind: "Clinic website, booking and admin",
    oneLine:
      "A public site in three languages where patients book and pay for appointments, with an admin panel for the clinic's staff.",
    stack: ["React", "Node.js", "Express", "Supabase", "Chapa", "i18next"],
    proof: ["Live site", "Case study"],
    period: "April 2025 to July 2026",
    role: "Sole developer",
    status: "Live at dradmikewmedcenter.com. The code is private.",
    links: [{ label: "Visit the live site", href: "https://dradmikewmedcenter.com" }],
    image: {
      src: "/work/dr-admikew.png",
      alt: "Home page of the Dr. Admikew Medical and Surgical Center website",
      width: 1907,
      height: 936,
    },
    problem: [
      "Dr. Admikew Medical and Surgical Center in Jigjiga needed patients to find its services and doctors and to book a visit without phoning the front desk.",
      "Its patients read English, Amharic or Somali, and most reach the site on a phone.",
    ],
    solution: [
      "The public site presents services, service areas, doctors and special offers in English, Amharic and Somali. A patient chooses a service, books an appointment and pays through Chapa, then receives a PDF invoice.",
      "Staff sign in to a separate admin panel to manage appointments, patients, doctors, departments, services, coupons and contact messages.",
    ],
    myRole: [
      "I built all three parts: the public site, the admin panel and the Express API, and I have maintained them across 123 commits over fifteen months.",
    ],
    architecture: [
      {
        choice: "Two React apps, one for patients and one for staff",
        why: "The public site stays small and fast, and admin code never ships to patients.",
      },
      {
        choice: "Express API in front of Supabase (PostgreSQL)",
        why: "Payment checks, invoices and email run on the server, where keys stay out of the browser.",
      },
      {
        choice: "Chapa for payment",
        why: "It is the payment method the clinic's patients already use.",
      },
      {
        choice: "Translation files per language",
        why: "The clinic can correct wording in one language without touching the others.",
      },
    ],
    challenges: [
      {
        title: "Three languages, two scripts",
        body: "Every page, form and message exists in English, Amharic and Somali, and layouts hold up when a label is twice as long in one language.",
      },
      {
        title: "Booking that ends in a confirmed payment",
        body: "An appointment is tied to a Chapa transaction, and the patient gets a generated PDF invoice.",
      },
      {
        title: "Changes without downtime",
        body: "New service areas, ward listings and doctor records were added while the site stayed in use.",
      },
    ],
    results: [
      "Live and in use by the clinic.",
      "Three languages: English, Amharic and Somali.",
      "123 commits over fifteen months of delivery and maintenance.",
    ],
    howBuilt: "Written by hand, without an AI coding agent.",
  },
  {
    slug: "go-delivery",
    name: "Go Delivery",
    kind: "Food delivery platform",
    oneLine:
      "A delivery service for Addis Ababa: a customer website and app, a rider app, and dashboards for restaurants and the office, on one API.",
    stack: ["Node.js", "Express 5", "PostgreSQL", "React 19", "TypeScript", "Expo"],
    proof: ["Public code", "Case study"],
    period: "University final-year project, rebuilt in December 2026",
    role: "Original author and maintainer",
    status: "Open source. Runs locally with a seeded demo city.",
    links: [{ label: "Read the code on GitHub", href: "https://github.com/dansev7/Go-Delivery" }],
    image: {
      src: "/work/go-delivery-website.webp",
      alt: "Go Delivery customer website start page showing when an order would arrive",
      width: 1500,
      height: 948,
    },
    extraImages: [
      {
        src: "/work/go-delivery-restaurant.webp",
        alt: "Go Delivery restaurant dashboard with sales summary and forecast",
        width: 1500,
        height: 992,
      },
    ],
    problem: [
      "A delivery service has four kinds of user who each need a different tool: the customer ordering, the restaurant cooking, the rider carrying and the office watching for trouble.",
      "My first version, written at university, worked on a good day. It trusted the price and the payment status sent by the phone, which no real service can do.",
    ],
    solution: [
      "One API serves six apps. Customers order on a website or a phone app and see when the food will arrive before they pay. Restaurants follow live orders, riders take the best delivery first, and the office handles refunds, payouts and complaints.",
      "The server decides every price and counts an order as paid only after it has asked Chapa.",
    ],
    myRole: [
      "I designed and wrote the original five-app project. In December 2026 I rebuilt it with an AI coding agent, setting the goals for each milestone and reviewing and merging each pull request.",
    ],
    architecture: [
      {
        choice: "PostgreSQL with hand-written SQL and 15 migrations",
        why: "Order and payment queries are easy to read, index and measure.",
      },
      {
        choice: "One Express API for all six apps",
        why: "Rules about prices, payments and permissions live in one place.",
      },
      {
        choice: "Payment verified on the server with Chapa",
        why: "A phone can claim anything. Only the payment provider knows whether money moved.",
      },
      {
        choice: "AI assistant that reads and explains, never acts",
        why: "It can answer questions about dishes or sales, and it cannot order, refund or approve. Everything works without an AI key.",
      },
    ],
    challenges: [
      {
        title: "Closing the trust gaps of the first version",
        body: "Prices, order status and payment status moved from the client to the server, with security tests that try the old shortcuts.",
      },
      {
        title: "Speed under load",
        body: "A load test with 200,000 orders and 100 simultaneous users found the slow queries. Index and query changes brought the office overview from about 6.3 seconds to under one second at the 95th percentile on the test machine.",
      },
      {
        title: "Being honest about what is unfinished",
        body: "The repository keeps a known-issues list: push notifications are built but not linked, and the phone apps have not yet been tested on a physical device.",
      },
    ],
    results: [
      "128 API test cases and 17 website tests, run in CI on Node 22, 24 and 26 against PostgreSQL.",
      "Six apps on one API: website, customer app, rider app, restaurant dashboard, office dashboard and the API itself.",
      "Demo data only. The restaurants, people and orders in the screenshots are made up.",
    ],
    howBuilt:
      "The December 2026 rebuild was written with Claude as a coding agent. The commit history shows it openly.",
  },
  {
    slug: "tibeb-kids",
    name: "Tibeb Kids",
    kind: "Early-learning app",
    oneLine:
      "A learning app for young children with English letters, numbers and Amharic fidel, plus a dashboard for parents.",
    stack: ["Next.js 16", "TypeScript", "Drizzle ORM", "SQLite", "Turso", "PWA"],
    proof: ["Public code", "Case study"],
    period: "October 2026",
    role: "Sole developer",
    status: "Open source.",
    links: [{ label: "Read the code on GitHub", href: "https://github.com/dansev7/Tibeb_Kids" }],
    problem: [
      "Good early-learning apps exist for English. Very few teach the Amharic fidel, and fewer still do both in one place for a child who is starting school in two languages.",
    ],
    solution: [
      "Tibeb Kids has three worlds: ABC Garden for English letters and early words, Number Farm for counting and sequences, and Fidel Village for the Amharic script. Each world is a ladder of short game levels.",
      "The app remembers which items a child gets wrong and brings them back at growing intervals. Parents get a dashboard, settings and a voice studio for recording prompts in a familiar voice.",
    ],
    myRole: [
      "I designed the curriculum structure, the data model and the games, and built the whole app in 69 commits over twelve days.",
    ],
    architecture: [
      {
        choice: "Leitner spaced repetition with five boxes",
        why: "A correct answer moves an item up a box and a wrong one sends it back to the start, which suits very young learners.",
      },
      {
        choice: "SQLite locally and Turso in the cloud, through Drizzle ORM",
        why: "The same schema runs on a laptop with no setup and keeps progress across devices when deployed.",
      },
      {
        choice: "Offline queue and installable PWA",
        why: "A child's session should not stop because the connection did.",
      },
    ],
    challenges: [
      {
        title: "Sound that works on every device",
        body: "Audio prompts are stored, cached and played back reliably, including recordings made by a parent.",
      },
      {
        title: "Levels that adapt without a teacher",
        body: "A level engine builds each round from the items due for review, so no two sessions are quite the same.",
      },
    ],
    results: [
      "Three worlds, including 15 phonics and early-word levels added in a second phase.",
      "About 15,000 lines of TypeScript.",
    ],
    howBuilt: "",
  },
];

export const otherWork = [
  {
    name: "JOTUN Paint stock system",
    what: "Inventory, sales and purchase approvals, suppliers and reports for a paint business. React and Supabase, installable as a PWA.",
    when: "2025 to 2026",
  },
  {
    name: "FevEventDecor",
    what: "Marketing website for an event decoration business. React and Tailwind.",
    when: "2025",
  },
  {
    name: "LifeOS",
    what: "Offline-first planner for web and Android that keeps two devices in step. Next.js, Flutter and Supabase.",
    when: "2026",
  },
];

export const experience = [
  {
    title: "Full-Stack Engineer",
    org: "Commercial Bank of Ethiopia",
    place: "Addis Ababa",
    period: "December 2025 to present",
    points: [
      "Co-developed the bank's in-house Internet Banking system from scratch: ASP.NET Core backend, Next.js web client and Flutter mobile app with multi-factor authentication. It serves 500K+ customers and has processed ETB 1.2 trillion in transactions.",
      "Built a soft-token mobile application in Flutter together with its full backend.",
    ],
  },
  {
    title: "Freelance developer",
    org: "Dr. Admikew Medical Center, EthioTech Leaders, JOTUN Paint, FevEventDecor",
    place: "Remote",
    period: "Since April 2025",
    points: [
      "Built and maintain a trilingual clinic website with booking, Chapa payment and an admin panel.",
      "Built a Django multi-site generator for EthioTech Leaders that turns form input into complete websites.",
      "Built a stock and sales system for a paint business and a marketing site for an event decorator.",
    ],
  },
  {
    title: "Web Developer",
    org: "National ID Ethiopia (Fayda)",
    place: "Addis Ababa",
    period: "July 2023 to March 2024",
    points: [
      "Built the backend of the National ID card print portal in Node.js, Express and PostgreSQL, with Chapa payment, EthioPost delivery sync and order tracking.",
      "Built the Events page and shipped interface updates for the official National ID website.",
      "Worked in agile sprints with senior engineers on identity management problems.",
    ],
  },
];

export const education = {
  degree: "B.Sc. in Computer Science",
  school: "University of Gondar",
  year: "2024",
};

export const skills = [
  {
    area: "Frontend",
    items: "React, Next.js, TypeScript, Tailwind CSS",
    seenIn: "EthioHIMS, Go Delivery, Tibeb Kids",
  },
  {
    area: "Backend",
    items: "ASP.NET Core and EF Core, Node.js and Express, Django, REST APIs, JWT sign-in",
    seenIn: "EthioHIMS, Go Delivery, Dr. Admikew",
  },
  {
    area: "Data",
    items: "PostgreSQL, SQL, migrations, Supabase, SQLite",
    seenIn: "EthioHIMS, Go Delivery, Dr. Admikew",
  },
  {
    area: "Mobile",
    items: "React Native with Expo, Flutter",
    seenIn: "Go Delivery, bank soft-token app",
  },
  {
    area: "Payments",
    items: "Chapa checkout and server-side verification",
    seenIn: "Dr. Admikew, Go Delivery",
  },
  {
    area: "Delivery",
    items: "Automated tests, GitHub Actions, Docker Compose, Linux deployment and backups",
    seenIn: "EthioHIMS, Go Delivery",
  },
  {
    area: "Working with AI agents",
    items: "Specifying, directing and reviewing agent-written code on large systems",
    seenIn: "EthioHIMS, Go Delivery",
  },
];

export const services = [
  {
    name: "Business web applications",
    body: "Dashboards, stock and sales systems, booking systems and admin panels, from the database to the screen.",
  },
  {
    name: "Clinic and hospital software",
    body: "Patient-facing sites with booking and payment, and internal systems for departments that need to share one record.",
  },
  {
    name: "Chapa payment integration",
    body: "Checkout added to an existing website or app, with payments verified on the server before an order counts as paid.",
  },
  {
    name: "Mobile apps",
    body: "Android and iOS apps in React Native or Flutter, with the API behind them.",
  },
];
