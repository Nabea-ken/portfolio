export const site = {
  name: "Ken Nabea",
  fullName: "Ken Mugambi Nabea",
  title: "Software Developer",
  location: "Nairobi, Kenya",
  email: "kmugambi29@gmail.com",
  phone: "+254 718 604 573",
  phoneHref: "tel:+254718604573",
  linkedin: "https://linkedin.com/in/ken-nabea-6b2423146",
  linkedinLabel: "linkedin.com/in/ken-nabea-6b2423146",
  github: "https://github.com/Nabea-ken",
  githubLabel: "github.com/Nabea-ken",
  cvPath: "/Ken-Mugambi-Nabea-CV-General.pdf",
  cvLabel: "Download CV",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certs", label: "Certs" },
  { href: "#contact", label: "Contact" },
] as const;

export const hero = {
  headline: "Building production web systems for government and live client products.",
  pitch:
    "Software developer in Nairobi supporting Kenya’s National Treasury eGP programme and shipping web apps with React, Node, Django, and PostgreSQL since January 2024.",
  ctas: [
    { href: "#projects", label: "View projects", kind: "primary" as const },
    { href: "/Ken-Mugambi-Nabea-CV-General.pdf", label: "Download CV", kind: "secondary" as const, download: true },
    { href: "#contact", label: "Contact", kind: "ghost" as const },
  ],
};

export const about = {
  title: "About",
  body: [
    "I support Kenya’s National Treasury e-Government Procurement (eGP) programme — supplier and procuring-entity onboarding, IFMIS data readiness, training curricula, and Data Protection Impact Assessment work.",
    "Since January 2024 I design, build, and operate production web applications with Python, JavaScript/TypeScript, React, Node.js, Django/Flask, and PostgreSQL — including live products such as Carjo and client sites for ICT and systems firms.",
    "Earlier ICT support at Regent Automobile Valuers covered devices, software, and office networking. BSc Mathematics and Computer Science, JKUAT.",
  ],
};

export type Project = {
  name: string;
  tagline: string;
  url?: string;
  urlLabel?: string;
  stack: string[];
  meta: string;
  featured: boolean;
  bullets: string[];
};

export const projects: Project[] = [
  {
    name: "Carjo",
    tagline: "Automotive marketplace for live Kenyan buyers and sellers",
    url: "https://carjo.co.ke",
    urlLabel: "carjo.co.ke",
    stack: ["React", "Redux", "Node/Express", "MongoDB", "Socket.io", "React Native/Expo"],
    meta: "Client / own product · March 2025 – Present",
    featured: true,
    bullets: [
      "Catalogue, seller flows, orders, and media uploads for real users.",
      "REST APIs, JWT auth, rate limiting, and mobile-money payment paths.",
      "Companion React Native (Expo) app; Git-based Linux deploys.",
    ],
  },
  {
    name: "My Duka POS",
    tagline: "Point of sale and stock for a client shop",
    stack: ["Django", "PostgreSQL", "Bootstrap", "M-Pesa Daraja", "Waitress"],
    meta: "Client delivery · 2025 – Present",
    featured: true,
    bullets: [
      "Roles for admin, cashier, and stock manager with barcode checkout and receipts.",
      "Lipa Na M-Pesa STK Push with HTTPS callback handling.",
      "Windows production install with backups and owner/cashier docs.",
    ],
  },
  {
    name: "Motion Pro Trends",
    tagline: "Marketing site for ICT hardware and integrated systems",
    url: "https://motionprotrends.com",
    urlLabel: "motionprotrends.com",
    stack: ["Next.js", "TypeScript", "Bootstrap 5", "Sass", "Playwright"],
    meta: "Client website · 2025 – Present",
    featured: true,
    bullets: [
      "Next.js App Router site with SEO metadata and JSON-LD.",
      "Contact API with validation, rate limiting, and email delivery.",
      "Playwright smoke tests and CI lint/build checks.",
    ],
  },
  {
    name: "Vunjes Infinity Solutions",
    tagline: "Multi-page marketing site focused on conversion",
    url: "https://vunjes.com",
    urlLabel: "vunjes.com",
    stack: ["Vite", "Bootstrap 5", "Sass", "Formspree", "Vercel"],
    meta: "Client website · 2025 – Present",
    featured: true,
    bullets: [
      "Home, services, work, process, about, and contact with clear IA.",
      "Automated SEO, sitemap, and robots in the production build.",
      "Vercel hosting, Cloudflare DNS, and Formspree lead capture.",
    ],
  },
  {
    name: "Task Smash",
    tagline: "AI productivity dashboard",
    stack: ["React", "Vite", "Firebase", "Gemini API", "Recharts"],
    meta: "Personal project",
    featured: false,
    bullets: [
      "CRUD task nodes with priority, calendar, and completion analytics.",
      "Gemini brainstorms objectives into prioritised, time-boxed lists.",
    ],
  },
  {
    name: "Splunk FPL Decision Lab",
    tagline: "Hands-on Splunk dashboards over Fantasy Premier League data",
    stack: ["Splunk", "SPL", "Python", "Flask"],
    meta: "Personal / training · 2025 – 2026",
    featured: false,
    bullets: [
      "Indexed FPL data and built Decision Lab dashboards in Splunk.",
      "Automated API → CSV refresh with a local Flask viewer.",
    ],
  },
  {
    name: "TechCamp Full-Stack Labs",
    tagline: "POS and payment APIs as coursework",
    stack: ["Flask", "SQLAlchemy", "PostgreSQL", "JWT", "M-Pesa Daraja"],
    meta: "TechCamp Kenya · Aug – Dec 2025",
    featured: false,
    bullets: [
      "Flask REST POS with JWT auth and PostgreSQL persistence.",
      "M-Pesa STK Push initiate/query/callback paths.",
    ],
  },
];

export type Job = {
  title: string;
  org: string;
  meta: string;
  bullets: string[];
};

export const experience: Job[] = [
  {
    title: "e-GP / ICT Intern",
    org: "The National Treasury Kenya (State Department for Public Investments and Assets Management)",
    meta: "January 2026 – Present · Nairobi",
    bullets: [
      "Registered and validated 100+ supplier profiles on the national e-GP Supplier Registration Portal.",
      "Mapped and onboarded 100+ procuring entities with RPA tools for nationwide eGP rollout.",
      "Supported Phase I eGP–IFMIS data mapping and contributed to the system DPIA.",
      "Helped develop multi-audience eGP training curricula used in national onboarding and ToT programmes.",
    ],
  },
  {
    title: "Software Developer",
    org: "Independent / Freelance & Carjo",
    meta: "January 2024 – Present · Nairobi · carjo.co.ke · vunjes.com · motionprotrends.com",
    bullets: [
      "Design, build, and operate production web apps with Python, Django/Flask, Node/Express, React, PostgreSQL, and MongoDB.",
      "Own feature delivery on Carjo: APIs, authentication, media uploads, and Linux/Git deploys for live users.",
      "Implement REST APIs and payment callbacks (including M-Pesa), handling late or duplicate notices carefully.",
      "Debug production faults from logs and SQL; produce handover docs for client adoption.",
    ],
  },
  {
    title: "ICT Support / Clerk",
    org: "Regent Automobile Valuers & Assessors Ltd",
    meta: "June 2021 – October 2023 · Nairobi",
    bullets: [
      "First contact for staff ICT: desktops, printers, applications, and office network connectivity.",
      "Installed and configured devices and software; documented fixes to reduce repeat downtime.",
      "Supported QuickBooks and digital records; explained issues clearly to non-technical users.",
    ],
  },
];

export const skills = [
  {
    label: "Languages",
    value: "Python, JavaScript, TypeScript, SQL, HTML, CSS, shell",
  },
  {
    label: "Web & data",
    value:
      "React, Next.js, Node.js/Express, Flask, Django, REST APIs, PostgreSQL, MongoDB, Firebase",
  },
  {
    label: "Mobile & analytics",
    value: "React Native / Expo, Splunk / SPL, Recharts",
  },
  {
    label: "Systems & ICT",
    value:
      "Linux, Windows, Git/GitHub, Vercel, Cloudflare DNS, LAN/office networking, Microsoft 365, Google Workspace",
  },
  {
    label: "Government & compliance",
    value: "eGP platform support, RPA onboarding workflows, IFMIS data mapping, DPIA awareness",
  },
  {
    label: "Practices",
    value:
      "Incident triage, evidence-based troubleshooting, runbooks, controlled-change documentation",
  },
] as const;

export type Cert = {
  title: string;
  org: string;
  year: string;
  href?: string;
};

export const certifications: Cert[] = [
  {
    title: "Introduction to Cybersecurity",
    org: "Cisco Networking Academy / ICT Authority, Kenya",
    year: "2026",
    href: "/certs/intro-to-cybersecurity.pdf",
  },
  {
    title: "Core Generative AI Skills",
    org: "Cisco Networking Academy / ICT Authority, Kenya",
    year: "2026",
    href: "/certs/core-generative-ai.pdf",
  },
  {
    title: "Introduction to Modern AI; Optimizing Generative AI; Digital Safety and Security Awareness",
    org: "Cisco Networking Academy / ICT Authority, Kenya",
    year: "2026",
  },
  {
    title: "Full Stack Software Development (With AI)",
    org: "TechCamp Kenya",
    year: "2025",
    href: "/certs/techcamp-fullstack.pdf",
  },
  {
    title: "Application Security Analyst Mastery Award for Students",
    org: "IBM Skills Academy",
    year: "2016/2017",
    href: "/certs/ibm-app-security.pdf",
  },
  {
    title: "Big Data Developer Mastery Award",
    org: "IBM Skills Academy",
    year: "2017",
  },
  {
    title: "CyberWeek Africa — Certificate of Participation",
    org: "KICC, Nairobi",
    year: "2026",
  },
];

export const education = {
  degree: "BSc Mathematics and Computer Science",
  school: "Jomo Kenyatta University of Agriculture and Technology",
  years: "2014 – 2018",
  detail: "Second Class Honours (Lower Division); awarded 30 November 2018",
};
