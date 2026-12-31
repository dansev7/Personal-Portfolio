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
  description:
    "Full-stack engineer in Addis Ababa working in React, ASP.NET Core, Node.js and PostgreSQL. Hospital, banking and clinic systems, from schema to screen.",
};

export type Project = {
  id: string;
  num: string;
  name: string;
  type: string;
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
  visual: "clinical" | "clinic" | "delivery" | "learning";
};

export type Experience = { date: string; role: string; company: string; items: string[] };

// The four layers of the system explorer in the hero.
export const layers: { name: string; tech: string; proof: string }[] = [
  {
    name: "Interface",
    tech: "React, Next.js, TypeScript, Flutter, React Native",
    proof: "Dense clinical screens in EthioHIMS, and a clinic site in three languages that patients use on their phones.",
  },
  {
    name: "API and rules",
    tech: "ASP.NET Core, Node.js and Express, JWT sign-in, Chapa verification",
    proof: "The server sets every price and checks every payment. In Go Delivery an order counts as paid only after the server has asked Chapa.",
  },
  {
    name: "Data",
    tech: "PostgreSQL, EF Core, hand-written SQL, migrations, Supabase",
    proof: "One patient record shared by every hospital department, and scripts that carry legacy records across.",
  },
  {
    name: "Operations",
    tech: "Automated tests, GitHub Actions, Docker Compose, Linux, backups",
    proof: "2,782 backend tests run on every change to EthioHIMS, with hourly and nightly backups and a restore drill.",
  },
];

export const method: [string, string, string][] = [
  ["01", "Specify", "Start with the people who will use the system and the records they keep. Write the module specification and data model first."],
  ["02", "Direct", "An AI coding agent writes most of the code on large systems, working to that specification."],
  ["03", "Review", "Merge only what passes review and automated tests. The server owns every rule about money and permissions."],
  ["04", "Disclose", "Each case study says how the project was built, and a known-issues list ships with everything I hand over."],
];

export const services: [string, string][] = [
  ["Business web applications", "Dashboards, stock and sales systems, booking systems and admin panels, from the database to the screen."],
  ["Clinic and hospital software", "Patient-facing sites with booking and payment, and internal systems for departments that need to share one record."],
  ["Chapa payment integration", "Checkout added to an existing website or app, with payments verified on the server before an order counts as paid."],
  ["Mobile applications", "Android and iOS apps in React Native or Flutter, with the API behind them."],
];

export const projects: Project[] = [
 {id:'ethiohims',num:'01',name:'EthioHIMS',type:'Hospital information system',desc:"One system for a hospital's whole patient journey, from registration and triage to pharmacy, billing and national reporting.",stack:'ASP.NET Core 10 · EF Core · PostgreSQL · React 19 · TypeScript · Docker',tags:['Healthcare','Full-stack','Enterprise'],proof:['About 380,000 lines across backend, frontend and tests, excluding generated migrations.','2,782 backend test cases and 136 frontend test files.','1,433 commits between August and December 2026.','Usage figures are not published because the system belongs to the hospital’s operations.'],problem:["A hospital runs on many desks that have to agree with each other: registration, triage, the consulting room, the laboratory, radiology, the pharmacy and the cashier. When each desk keeps its own records, patients repeat themselves, charges go missing and reports for the health ministry are assembled by hand.","Off-the-shelf systems rarely fit Ethiopian practice. Dates follow the Ethiopian calendar, the clock is read on a 12-hour local convention, and reporting follows national formats."],built:["EthioHIMS is a single web application that follows the patient through the building. Each department has its own screens, and all of them read and write the same record.","It covers registration, triage, outpatient and inpatient care, the operating room, laboratory, radiology, pharmacy, cashier and billing, with printed documents and statutory reporting on top.","I am the only developer. I wrote the specifications, designed the data model and module boundaries, and built the backend, the React frontend, the tests and the deployment.","A separate documentation repository holds 34 module specifications and the architecture decision records the code refers to."],engineering:[['Clean Architecture in four projects: Domain, Application, Infrastructure and Api','Clinical and billing rules stay in plain C# that can be tested without a database or a web server.'],['PostgreSQL through Entity Framework Core','Constraints, concurrency and migrations are tested against a real PostgreSQL, and SQLite keeps local setup free of configuration.'],['React 19 and TypeScript with hand-built components','Dense clinical screens need exact control over layout, keyboard use and printing.'],['JWT sign-in with a per-account security stamp checked on every request','Changing a password or a role takes effect at once instead of waiting for a token to expire.']],builtWith:'Built with Claude as a coding agent on most commits. I plan each module, direct the work and merge what passes review and tests.',visual:'clinical'},
 {id:'dr-admikew',num:'02',name:'Dr. Admikew Medical Center',type:'Clinic website, booking and admin',desc:'A public site in three languages where patients book and pay for appointments, with an admin panel for the clinic’s staff.',stack:'React · Node.js · Express · Supabase · Chapa · i18next',tags:['Live product','Payments','Multilingual'],link:'https://dradmikewmedcenter.com',linkLabel:'Visit live site',image:{src:'/work/dr-admikew.png',width:1907,height:936},problem:['Dr. Admikew Medical and Surgical Center in Jigjiga needed patients to find its services and doctors and to book a visit without phoning the front desk.','Its patients read English, Amharic or Somali, and most reach the site on a phone.'],built:['The public site presents services, service areas, doctors and special offers in English, Amharic and Somali. A patient chooses a service, books an appointment and pays through Chapa, then receives a PDF invoice.','Staff sign in to a separate admin panel to manage appointments, patients, doctors, departments, services, coupons and contact messages.','I built all three parts: the public site, the admin panel and the Express API, and I have maintained them across 123 commits over fifteen months.'],engineering:[['Two React apps, one for patients and one for staff','The public site stays small and fast, and admin code never ships to patients.'],['Express API in front of Supabase (PostgreSQL)','Payment checks, invoices and email run on the server, where keys stay out of the browser.'],['Chapa for payment','It is the payment method the clinic’s patients already use.'],['Translation files per language','The clinic can correct wording in one language without touching the others.']],proof:['Live and in use by the clinic.','Three languages: English, Amharic and Somali.','123 commits over fifteen months of delivery and maintenance.'],builtWith:'Written by hand, without an AI coding agent.',visual:'clinic'},
 {id:'go-delivery',num:'03',name:'Go Delivery',type:'Food delivery platform',desc:'A delivery service for Addis Ababa: a customer website and app, a rider app, and dashboards for restaurants and the office, on one API.',stack:'Node.js · Express 5 · PostgreSQL · React 19 · TypeScript · Expo',tags:['Open source','Multi-app','Payments'],link:'https://github.com/dansev7/Go-Delivery',linkLabel:'Explore on GitHub',image:{src:'/work/go-delivery-website.webp',width:1500,height:948},problem:['A delivery service has four kinds of user who each need a different tool: the customer ordering, the restaurant cooking, the rider carrying and the office watching for trouble.','My first version, written at university, worked on a good day. It trusted the price and the payment status sent by the phone, which no real service can do.'],built:['One API serves six apps. Customers order on a website or a phone app and see when the food will arrive before they pay. Restaurants follow live orders, riders take the best delivery first, and the office handles refunds, payouts and complaints.','The server decides every price and counts an order as paid only after it has asked Chapa.','I designed and wrote the original five-app project. In December 2026 I rebuilt it with an AI coding agent, setting the goals for each milestone and reviewing and merging each pull request.'],engineering:[['PostgreSQL with hand-written SQL and 15 migrations','Order and payment queries are easy to read, index and measure.'],['One Express API for all six apps','Rules about prices, payments and permissions live in one place.'],['Payment verified on the server with Chapa','A phone can claim anything. Only the payment provider knows whether money moved.'],['AI assistant that reads and explains, never acts','It can answer questions about dishes or sales, and it cannot order, refund or approve. Everything works without an AI key.']],proof:['128 API test cases and 17 website tests, run in CI on Node 22, 24 and 26 against PostgreSQL.','Six apps on one API: website, customer app, rider app, restaurant dashboard, office dashboard and the API itself.','Demo data only. The restaurants, people and orders in the screenshots are made up.'],builtWith:'The December 2026 rebuild was written with Claude as a coding agent. The commit history shows it openly.',visual:'delivery'},
 {id:'tibeb-kids',num:'04',name:'Tibeb Kids',type:'Early-learning app',desc:'A learning app for young children with English letters, numbers and Amharic fidel, plus a dashboard for parents.',stack:'Next.js 16 · TypeScript · Drizzle ORM · SQLite · Turso · PWA',tags:['Education','PWA','Offline-first'],link:'https://github.com/dansev7/Tibeb_Kids',linkLabel:'Explore on GitHub',problem:['Good early-learning apps exist for English. Very few teach the Amharic fidel, and fewer still do both in one place for a child who is starting school in two languages.'],built:['Tibeb Kids has three worlds: ABC Garden for English letters and early words, Number Farm for counting and sequences, and Fidel Village for the Amharic script. Each world is a ladder of short game levels.','The app remembers which items a child gets wrong and brings them back at growing intervals. Parents get a dashboard, settings and a voice studio for recording prompts in a familiar voice.','I designed the curriculum structure, the data model and the games, and built the whole app in 69 commits over twelve days.'],engineering:[['Leitner spaced repetition with five boxes','A correct answer moves an item up a box and a wrong one sends it back to the start, which suits very young learners.'],['SQLite locally and Turso in the cloud, through Drizzle ORM','The same schema runs on a laptop with no setup and keeps progress across devices when deployed.'],['Offline queue and installable PWA',"A child's session should not stop because the connection did."]],proof:['Three worlds, including 15 phonics and early-word levels added in a second phase.','About 15,000 lines of TypeScript.'],visual:'learning'}
];
export const experiences: Experience[] = [
 {date:'December 2025 — Present',role:'Full-Stack Engineer',company:'Commercial Bank of Ethiopia',items:["Co-developed the bank's in-house Internet Banking system from scratch: ASP.NET Core backend, Next.js web client and Flutter mobile app with multi-factor authentication.",'It serves 500K+ customers and has processed ETB 1.2 trillion in transactions.','Built a soft-token mobile application in Flutter together with its full backend.']},
 {date:'Since April 2025',role:'Freelance developer',company:'Dr. Admikew Medical Center · EthioTech Leaders · JOTUN Paint · FevEventDecor',items:['Built and maintain a trilingual clinic website with booking, Chapa payment and an admin panel.','Built a Django multi-site generator for EthioTech Leaders that turns form input into complete websites.','Built a stock and sales system for a paint business and a marketing site for an event decorator.']},
 {date:'July 2023 — March 2024',role:'Web Developer',company:'National ID Ethiopia (Fayda)',items:['Built the backend of the National ID card print portal in Node.js, Express and PostgreSQL, with Chapa payment, EthioPost delivery sync and order tracking.','Built the Events page and shipped interface updates for the official National ID website.','Worked in agile sprints with senior engineers on identity management problems.']}
];
