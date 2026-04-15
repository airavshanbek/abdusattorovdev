export type NavItem = {
  id: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  techStack: string[];
  links: {
    live?: string;
    github?: string;
  };
};

export const navItems: NavItem[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const profileLinks = {
  resume: "/resume.pdf",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  telegram: "https://t.me/your-username",
  email: "mailto:your-email@example.com",
};

export const profilePhoto = {
  src: "/profile/ravshanbek.jpg",
  alt: "Ravshanbek Abdusattorov portrait",
};

export const projects: Project[] = [
  {
    id: "safardosh",
    title: "Safardosh",
    shortDescription:
      "Telegram-based web app helping people find partners for shared goals.",
    fullDescription:
      "Safardosh is designed to connect users around aligned goals and accountability. The product focuses on low-friction onboarding and social matching patterns, with architecture prepared for Vercel deployment.",
    highlights: [
      "Telegram-first user flow",
      "Goal-based partner matching concept",
      "Deployment-friendly architecture for Vercel",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    links: {
      live: "https://example.com",
      github: "https://github.com/your-username/safardosh",
    },
  },
  {
    id: "ai-hackathon-platform",
    title: "AI Hackathon Platform",
    shortDescription:
      "Top 25 finalist team out of 150+ applicants with AI-agent powered workflows.",
    fullDescription:
      "This platform was built for rapid innovation during hackathon conditions and focused on integrating AI agents into product workflows. The project balanced speed, scalability, and team collaboration.",
    highlights: [
      "Top 25 finalists from 150+ teams",
      "AI agents integrated in product flow",
      "Modern web architecture under tight deadlines",
    ],
    techStack: ["Next.js", "AI Agents", "Vercel", "TypeScript"],
    links: {
      live: "https://example.com",
      github: "https://github.com/your-username/ai-hackathon-platform",
    },
  },
  {
    id: "school-21-core-architecture",
    title: "School 21 Core Architecture",
    shortDescription:
      "Low-level C projects covering memory management and system calls.",
    fullDescription:
      "A deep dive into systems programming at School 21, including projects that demanded precision with memory, process behavior, and UNIX/Linux fundamentals. Milestones were completed with 110% evaluations.",
    highlights: [
      "Advanced C memory management",
      "System-call and UNIX/Linux level practice",
      "110% milestone evaluation scores",
    ],
    techStack: ["C", "Linux", "Bash"],
    links: {
      github: "https://github.com/your-username/school21-core",
    },
  },
];

export const skills = {
  technical: [
    "C",
    "Bash",
    "Linux",
    "Next.js",
    "Vercel",
    "Cursor",
    "AI Agents",
    "Data Analytics",
  ],
  soft: [
    "Team Leadership",
    "Agile Planning",
    "Time Management",
    "Problem Solving",
  ],
};
