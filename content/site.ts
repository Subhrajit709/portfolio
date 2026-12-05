// Everything a visitor reads lives here. Edit this file, not the components.
// In bubble and about text, [[double brackets]] mark the highlighted words.

export const PROFILE = {
  name: "Subhrajit Sahoo",
  role: "Full-stack developer",
  location: "Bhubaneswar, Odisha",
  timeZone: "Asia/Kolkata",
  email: "subhrajitsahoo709@gmail.com",
  phone: "+91 77354 76416",
  github: "https://github.com/Subhrajit709",
  linkedin: "https://www.linkedin.com/in/subhrajit-sahoo-3897b8280",
  resume: "/Subhrajit_Sahoo_Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-tau-plum-50.vercel.app",
} as const;

export const HERO = {
  headline: ["I build", "web apps that"],
  lightWord: "work.",
};

export const ABOUT =
  "I'm a full-stack developer in Bhubaneswar, currently at Systaweb Solutions. Before that I built a geospatial dashboard at ISRO. I work across React, Next.js, Node and MongoDB, and I care most about [[turning complicated products]] into pages people actually get.";

/** What the mascot says. */
export const MASCOT_LINES = {
  hello: "Hey, I'm [[Subhrajit.]] Scroll and I'll walk you through my work.",
  returning: "Oh, you're back. [[Round two?]]",
  hint: "You can [[pick me up,]] by the way.",
  hintTouch: "Go on, [[tap me.]]",
  grabbed: "Whoa! [[Put me down.]]",
  dropped: "Thanks. [[Much better.]]",
  poked: ["Hey! [[That tickles.]]", "Yes? [[Keep scrolling.]]", "[[Boop.]] Okay, okay."],
  contact: "You made it. [[Say hi?]]",
  emailHover: "That's my inbox. [[Click]] to copy it.",
  copied: "[[Copied!]] Talk soon.",
};

export type Chapter = {
  slug: string;
  name: string;
  href: string;
  hosts: string[];
  bg: string;
  fg: "paper" | "ink";
  accent: string; // highlight colour inside the light speech bubbles
  side: "right" | "left"; // where the devices sit; the mascot takes the other side
  lines: string[];
  desktop: string[];
  phone: string[];
  alt: string;
};

export const CHAPTERS: Chapter[] = [
  {
    slug: "orcamail",
    name: "OrcaMail",
    href: "https://sit-app.orcamail.in/marketing-page",
    hosts: ["orcamail.in"],
    bg: "#101310",
    fg: "paper",
    accent: "#3d7a12",
    side: "right",
    lines: [
      "This is [[OrcaMail,]] an email marketing platform. I build its public site in Next.js at Systaweb.",
      "Features, pricing, templates, docs, blog. Each page has to explain [[something tricky]] in plain words.",
      "Segmentation, automations, SPF and DKIM. My job is making that [[feel simple.]]",
    ],
    desktop: ["/work/orcamail/desktop-1.webp", "/work/orcamail/desktop-2.webp", "/work/orcamail/desktop-3.webp"],
    phone: ["/work/orcamail/phone-1.webp", "/work/orcamail/phone-2.webp", "/work/orcamail/phone-3.webp"],
    alt: "OrcaMail marketing site",
  },
  {
    slug: "hireflow",
    name: "HireFlow",
    href: "https://hire-flow-tau-ten.vercel.app/",
    hosts: ["hire-flow-tau-ten.vercel.app"],
    bg: "#ffd84a",
    fg: "ink",
    accent: "#6b48e0",
    side: "left",
    lines: [
      "Next, [[HireFlow,]] a hiring portal I built on my own with Next.js, Express and MongoDB.",
      "Recruiters move people through a [[seven-stage pipeline]] and score every interview the same way.",
      "The fit score [[shows its working,]] so nobody has to trust a mystery number.",
    ],
    desktop: ["/work/hireflow/desktop-1.webp", "/work/hireflow/desktop-2.webp", "/work/hireflow/desktop-3.webp"],
    phone: ["/work/hireflow/phone-1.webp", "/work/hireflow/phone-2.webp", "/work/hireflow/phone-3.webp"],
    alt: "HireFlow recruitment portal",
  },
  {
    slug: "rainfall",
    name: "Rainfall-Runoff",
    href: "https://rainfall-runoff-dashboard.vercel.app/",
    hosts: ["rainfall-runoff-dashboard.vercel.app"],
    bg: "#0d1f3a",
    fg: "paper",
    accent: "#a35a00",
    side: "right",
    lines: [
      "At [[ISRO's remote sensing centre]] I built this dashboard for the Karnali River Basin.",
      "Zoom into the basin and every blue point is [[real rainfall data]] you can open.",
      "Six ML models sit behind one Flask API. I took it all the way [[to production.]]",
    ],
    desktop: ["/work/rainfall/desktop-1.webp", "/work/rainfall/desktop-2.webp", "/work/rainfall/desktop-3.webp"],
    phone: ["/work/rainfall/phone-1.webp", "/work/rainfall/phone-2.webp", "/work/rainfall/phone-3.webp"],
    alt: "Rainfall-runoff monitoring dashboard",
  },
  {
    slug: "gobuddy",
    name: "GoBuddy",
    href: "https://gobuddy2-0-k4wz.vercel.app/",
    hosts: ["gobuddy2-0-k4wz.vercel.app"],
    bg: "#c6aaf8",
    fg: "ink",
    accent: "#5b21b6",
    side: "left",
    lines: [
      "Last one: [[GoBuddy.]] It finds a fair middle point for a group meetup.",
      "Group chat in real time, and [[UPI payments]] with a QR code you can actually scan.",
      "Accounts use JWT and bcrypt, and I moved the whole app to [[Next.js and TypeScript.]]",
    ],
    desktop: ["/work/gobuddy/desktop-1.webp", "/work/gobuddy/desktop-2.webp", "/work/gobuddy/desktop-3.webp"],
    phone: ["/work/gobuddy/phone-1.webp", "/work/gobuddy/phone-2.webp", "/work/gobuddy/phone-3.webp"],
    alt: "GoBuddy meetup planner",
  },
];

export const CONTACT = {
  heading: "Hiring? Let's talk.",
  sub: "Open to full-time roles and freelance work.",
};

export type Job = {
  org: string;
  role: string;
  when: string;
  place: string;
  points: string[];
  link?: { label: string; href: string };
};

export const JOBS: Job[] = [
  {
    org: "Systaweb Solutions",
    role: "Junior Web Developer · Full-time",
    when: "Oct 2026 – Now",
    place: "Bhubaneswar",
    points: [
      "Building the public site for OrcaMail, the company's multi-tenant email marketing SaaS, in Next.js: features, pricing, templates, integrations, docs and blog, with interactive product previews, SEO and Open Graph, and light and dark themes.",
      "Working directly with the founder to turn segmentation, the drag-and-drop campaign builder, automation flows, bot-filtered analytics and SPF/DKIM verification into pages a marketer can follow.",
      "Building the company website, systawebsolutions.com, in WordPress and Elementor ahead of its launch.",
    ],
    link: { label: "OrcaMail", href: "https://sit-app.orcamail.in/marketing-page" },
  },
  {
    org: "ISRO · NRSC",
    role: "Software Development Intern",
    when: "Jan – Apr 2026",
    place: "Hyderabad",
    points: [
      "Built and deployed a geospatial rainfall-runoff monitoring dashboard in React and Flask for the Karnali River Basin, covering several years of rainfall and runoff data.",
      "Integrated six machine learning models into the Flask backend for runoff analysis, used Firebase for storage, and owned it through to production on Vercel.",
    ],
    link: { label: "Dashboard", href: "https://rainfall-runoff-dashboard.vercel.app/" },
  },
];

export type WorkItem = {
  name: string;
  tag: string;
  href: string;
  image?: string;
  tone: string; // card background
};

export const ALL_WORK: WorkItem[] = [
  { name: "OrcaMail", tag: "Systaweb", href: CHAPTERS[0].href, image: "/work/orcamail/desktop-1.webp", tone: "#141a12" },
  { name: "HireFlow", tag: "Side project", href: CHAPTERS[1].href, image: "/work/hireflow/desktop-3.webp", tone: "#2a2410" },
  { name: "Rainfall-Runoff", tag: "ISRO", href: CHAPTERS[2].href, image: "/work/rainfall/desktop-2.webp", tone: "#0b1a30" },
  { name: "GoBuddy", tag: "Side project", href: CHAPTERS[3].href, image: "/work/gobuddy/desktop-1.webp", tone: "#1c1030" },
  { name: "Weather App", tag: "GitHub", href: "https://github.com/Subhrajit709/weatherapp", image: "/work/weather-app.webp", tone: "#10161f" },
  { name: "Resume Builder", tag: "GitHub", href: "https://github.com/Subhrajit709/resumebuilder", image: "/work/resume-builder.webp", tone: "#0f1c1c" },
  { name: "Battleship", tag: "GitHub", href: "https://github.com/Subhrajit709/battleship", tone: "#0b0b0c" },
];

export const STACK = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "SQL", "HTML & CSS"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Bootstrap"] },
  { label: "Backend", items: ["Node.js", "Express", "Flask", "REST APIs", "JWT & bcrypt"] },
  { label: "Data & cloud", items: ["MongoDB Atlas", "Firebase", "Vercel"] },
  { label: "CMS & tools", items: ["WordPress", "Elementor", "Git & GitHub", "Vite", "VS Code"] },
  { label: "AI / ML", items: ["ML model integration", "Generative AI"] },
];

export const SCHOOLING = [
  { place: "Trident Academy of Technology", what: "B.Tech, CSE (AI & ML) · CGPA 7.1", when: "2022 – 2026" },
  { place: "Kalinga Bharati Residential HSS", what: "Class XII, Science (CHSE Odisha)", when: "2020 – 2022" },
  { place: "Oracle University", what: "Generative AI Certification", when: "Certificate" },
];
