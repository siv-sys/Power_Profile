/**
 * Everything the site says lives in this file.
 * The page, the chat assistant and the share image all read from here.
 */

export type Tone = "cyan" | "blue" | "purple" | "teal";

export const profile = {
  name: "Siv Sann",
  title: "Full-Stack & AI Developer",
  typewriter: [
    "Building Agentic AI Tools",
    "Designing Modern Web Apps",
    "Crafting High-Performance UX",
    "Teaching C# and OOP",
  ],
  intro:
    "I craft high-performance web applications with precision: fast, scalable and secure full-stack solutions built with modern technologies. I also teach object-oriented C# at the National Polytechnic Institute of Cambodia.",
  location: "Phnom Penh, Cambodia",
  available: true,
  availability: "Open for Opportunities",
  availabilityDetail:
    "Yes. I'm open to full-time roles and to freelance work. Send me a short note about the project and your timeline, and I'll get back to you within 24 hours.",
  goal: "My five-year goal is to become a CTO.",
  email: "sannsiv49@gmail.com",
  /** The file is in the public folder. Replace it there to update your CV. */
  cv: "/siv-sann-cv.pdf",
};

/** Leave `url` empty and the button stays visible but switched off. */
export const socials: { label: string; url: string }[] = [
  { label: "GitHub", url: "https://github.com/siv-sys" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/sann-siv-5a9153376/" },
  { label: "Telegram", url: "https://t.me/SannSiv" },
];

export type ProjectCategory = "AI/Agentic" | "Full-Stack" | "Frontend" | "Web3";
export type ProjectArt = "plate" | "chat" | "schedule" | "shelf" | "ring" | "weather" | "devices" | "stock";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  tone: Tone;
  art: ProjectArt;
  stack: string[];
  /** One true, checkable fact. Swap in user numbers once you can measure them. */
  metric: string;
  /** Shown only when the card is wide. */
  details?: string[];
  demoUrl?: string;
  repoUrl?: string;
};

/** Filters are built from the categories used here, so a Web3 tab appears with your first Web3 project. */
export const projects: Project[] = [
  {
    slug: "onlinetest",
    title: "OnlineTest",
    summary:
      "An online exam platform for schools, from question bank to student answers.",
    category: "Full-Stack",
    tone: "cyan",
    art: "plate",
    stack: ["Vue 3", "Laravel", "MySQL", "Sanctum"],
    metric: "⚡ 4 roles, QR enrolment",
    details: [
      "Owners, admins, teachers and students each get their own access.",
      "Students join an exam group by scanning a QR code.",
      "Built-in vision tests, with colour plates drawn on canvas.",
    ],
  },
  {
    slug: "telegram-autoreply",
    title: "Telegram Auto-Reply",
    summary:
      "Answers chosen contacts while I'm busy, in the language they wrote in, and picks out urgent messages.",
    category: "AI/Agentic",
    tone: "purple",
    art: "chat",
    stack: ["Python", "Telethon", "pytest"],
    metric: "⚡ Khmer and English",
  },
  {
    slug: "cleaning-follow-up",
    title: "Cleaning Follow-Up",
    summary: "Keeps track of cleaning tasks behind a login, with no server of its own to maintain.",
    category: "Full-Stack",
    tone: "teal",
    art: "schedule",
    stack: ["React", "Supabase", "Vercel"],
    metric: "⚡ Live, zero backend servers",
    demoUrl: "https://cleanning-follow-up.vercel.app",
  },
  {
    slug: "ecommerce",
    title: "Laravel + Vue Store",
    summary:
      "A complete online shop with an admin panel, built to teach full-stack development.",
    category: "Full-Stack",
    tone: "blue",
    art: "shelf",
    stack: ["Laravel 11", "Vue 3", "Pinia", "MariaDB"],
    metric: "⚡ Shop, admin panel and API",
    details: [
      "The shop and the API run as two separate apps with token login.",
      "Resized thumbnails and lazy loading keep product pages light.",
      "Deployed on Ubuntu behind Nginx.",
    ],
    repoUrl: "https://github.com/siv-sys/Full_Stack_Laravel",
  },
  {
    slug: "unique-ring",
    title: "Unique Ring",
    summary:
      "Links a physical ring to a digital record, so anyone can check whether someone is in a relationship.",
    category: "Full-Stack",
    tone: "purple",
    art: "ring",
    stack: ["React", "Node.js", "Express", "MySQL", "Redis"],
    metric: "⚡ One registration per lifetime",
    details: [
      "Couples choose public, with partner name and start date, or private.",
      "Search by name, ring ID or username, with every ring activated by an admin.",
      "Protected by bcrypt, JWT login and Redis rate limiting.",
    ],
    repoUrl: "https://github.com/siv-sys/Service_Selling_Unique_Ring",
  },
  {
    slug: "weather-dashboard",
    title: "Weather Forecast Dashboard",
    summary:
      "Current conditions and multi-day forecasts by city or location, with colours that change with the weather.",
    category: "Frontend",
    tone: "cyan",
    art: "weather",
    stack: ["JavaScript", "SASS", "Bootstrap", "Weather API"],
    metric: "⚡ Live weather data",
    details: [
      "Shows temperature, humidity and wind speed for any city.",
      "Handles wrong city names and failed connections clearly.",
    ],
    demoUrl: "https://mapweather.vercel.app/",
    repoUrl: "https://github.com/sreyroth1/Weather-Project-C8",
  },
  {
    slug: "computer-shop",
    title: "Computer Shop",
    summary:
      "An object-oriented online shop with inventory management, payment processing and API integrations.",
    category: "Full-Stack",
    tone: "blue",
    art: "devices",
    stack: ["PHP", "MySQL", "OOP", "SASS"],
    metric: "⚡ Built on OOP and design patterns",
    repoUrl: "https://github.com/leak1415/computer-shop",
  },
  {
    slug: "inventory-management",
    title: "Inventory Management System",
    summary: "Streamlines stock control, automates order processing and makes warehouse work more efficient.",
    category: "Full-Stack",
    tone: "teal",
    art: "stock",
    stack: ["Python", "MySQL", "SASS", "Git"],
    metric: "⚡ Real-time stock tracking",
    details: [
      "Low-stock alerts before anything runs out.",
      "Data reports that help cut waste and keep records accurate.",
    ],
    repoUrl: "https://github.com/siv-sys/Inventory_Management_System",
  },
];

export type Level = "Daily" | "Confident" | "Learning";
export type SkillGroupId = "ai" | "frontend" | "backend" | "devops";

export type SkillGroup = {
  id: SkillGroupId;
  title: string;
  blurb: string;
  tone: Tone;
  skills: { name: string; level: Level; usedFor: string }[];
};

/** Order matters: the hero draws these as layers, top to bottom. */
export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: "AI & Agents",
    blurb: "Bots and assistants that take a job off someone's hands.",
    tone: "purple",
    skills: [
      { name: "Telegram bots", level: "Confident", usedFor: "Auto-reply in two languages" },
      { name: "Agent skills", level: "Confident", usedFor: "Course outlines in Khmer" },
      { name: "Prompt design", level: "Confident", usedFor: "Teaching materials" },
      { name: "Claude API", level: "Learning", usedFor: "This site's assistant" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces people can use without a manual.",
    tone: "cyan",
    skills: [
      { name: "Vue 3", level: "Daily", usedFor: "OnlineTest, store" },
      { name: "React", level: "Confident", usedFor: "Cleaning Follow-Up" },
      { name: "Angular", level: "Confident", usedFor: "CKSN Partner Portal" },
      { name: "TypeScript", level: "Confident", usedFor: "CKSN Partner Portal" },
      { name: "JavaScript", level: "Confident", usedFor: "Weather dashboard, Unique Ring" },
      { name: "HTML5", level: "Confident", usedFor: "Semantic, accessible pages" },
      { name: "CSS3 & SCSS", level: "Confident", usedFor: "Weather dashboard, Computer Shop" },
      { name: "Next.js", level: "Learning", usedFor: "This site" },
      { name: "Tailwind CSS", level: "Learning", usedFor: "This site" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs, business rules and the data behind them.",
    tone: "blue",
    skills: [
      { name: "Laravel", level: "Daily", usedFor: "OnlineTest, store" },
      { name: "Node.js & Express", level: "Daily", usedFor: "CKSN Partner Portal" },
      { name: "C# / .NET", level: "Daily", usedFor: "Teaching OOP at NPIC" },
      { name: "MySQL & MariaDB", level: "Daily", usedFor: "Most projects here" },
      { name: "PHP", level: "Confident", usedFor: "Computer Shop, Laravel apps" },
      { name: "SQLite", level: "Confident", usedFor: "Small local databases" },
      { name: "SQL Server", level: "Confident", usedFor: "POS teaching system" },
      { name: "Python", level: "Confident", usedFor: "Bots and small tools" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    blurb: "Getting it onto a server and keeping it there.",
    tone: "teal",
    skills: [
      { name: "Git & GitHub", level: "Daily", usedFor: "Branches and code review" },
      { name: "Nginx", level: "Confident", usedFor: "Three-server deployment" },
      { name: "Ubuntu Server", level: "Confident", usedFor: "Laravel and Vue hosting" },
      { name: "Jira", level: "Confident", usedFor: "Planning Unique Ring" },
      { name: "Power BI", level: "Confident", usedFor: "Reports and dashboards" },
      { name: "Docker", level: "Learning", usedFor: "Local environments" },
    ],
  },
];

export type Role = {
  period: string;
  title: string;
  place: string;
  summary: string;
  details: string[];
  tags: string[];
};

export const timeline: Role[] = [
  {
    period: "Aug to Nov 2026",
    title: "Backend Developer Intern",
    place: "CKSN International Transport, Phnom Penh",
    summary: "Built features across the Partner Portal and Booking System used by a logistics company.",
    details: [
      "Delivered the Fleet Rate module end to end: table, API and screens.",
      "Added status rules so an expense is only rejected when that is allowed, and always with a reason.",
      "Built email notifications with signed links that expire after seven days.",
    ],
    tags: ["Angular", "Express", "TypeORM", "MySQL"],
  },
  {
    period: "Ongoing",
    title: "C# Instructor",
    place: "National Polytechnic Institute of Cambodia",
    summary: "Teach object-oriented programming in the Department of Web Development.",
    details: [
      "Write the course outlines, exams and classroom tools in Khmer.",
      "Teach OOP through a working point-of-sale system backed by SQL Server.",
      "Released VConsoleKit, an MIT-licensed C# toolkit for building console interfaces.",
    ],
    tags: ["C#", ".NET Framework", "SQL Server"],
  },
  {
    period: "2026",
    title: "Real-World Project",
    place: "Passerelles Numériques Cambodia with Santi Sena NGO",
    summary: "Worked with a partner organisation as the final project of my degree programme.",
    details: ["Worked with a real client organisation and presented the finished project."],
    tags: ["Teamwork", "Client work"],
  },
  {
    period: "Class of 2026",
    title: "Web Development",
    place: "Passerelles Numériques Cambodia",
    summary: "Trained in full-stack web development through team and solo projects.",
    details: [
      "Scrum Master on Service Selling Unique Ring, a team store built with React, Express and Redis.",
      "Built an inventory system on my own and deployed it across three servers.",
    ],
    tags: ["React", "Node.js", "Scrum"],
  },
];
