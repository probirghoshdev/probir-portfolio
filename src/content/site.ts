import type {
  ExperienceEntry,
  LearningFocus,
  NavItem,
  Profile,
  SkillGroup,
  SocialLink,
} from "@/types/content";

export const profile = {
  name: "Probir Ghosh",
  monogram: "PG",
  role: "Full-Stack Developer",
  statement:
    "Full-Stack Developer with 3+ years of experience as a Web Development Instructor at Programming Hero.",
  coreStack: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Prisma",
  ],
} satisfies Profile;

export const navigation = [
  { label: "About", href: "/#about", index: "01" },
  { label: "Skills", href: "/#skills", index: "02" },
  { label: "Experience", href: "/#experience", index: "03" },
  { label: "Learning", href: "/#learning", index: "04" },
  { label: "Projects", href: "/#projects", index: "05" },
  { label: "Contact", href: "/#contact", index: "06" },
] satisfies readonly NavItem[];

export const socialLinks = [
  {
    label: "LinkedIn",
    handle: "probirghoshdev",
    href: "https://linkedin.com/in/probirghoshdev/",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    handle: "probirghoshdev",
    href: "https://github.com/probirghoshdev",
    icon: "github",
  },
] satisfies readonly SocialLink[];

export const about = {
  title: "About Me",
  intro:
    "I'm Probir Ghosh, a Full-Stack Developer with 3+ years of experience as a Web Development Instructor at Programming Hero.",
  body: [
    "I work with JavaScript and TypeScript, React and Next.js for the frontend, Node.js and Express.js on the server, and PostgreSQL with Prisma for data.",
  ],
  ledger: [
    { label: "Role", value: "Full-Stack Developer" },
    {
      label: "Experience",
      value: "3+ years as a Web Development Instructor at Programming Hero",
    },
    {
      label: "Core stack",
      value: "JavaScript, TypeScript, React, Next.js, Node.js, Express.js, PostgreSQL, Prisma",
    },
  ],
} as const;

export const skillGroups = [
  { id: "languages", label: "Languages", items: ["JavaScript", "TypeScript"] },
  { id: "frontend", label: "Frontend", items: ["React", "Next.js"] },
  { id: "backend", label: "Backend", items: ["Node.js", "Express.js"] },
  { id: "data", label: "Data", items: ["PostgreSQL", "Prisma"] },
] satisfies readonly SkillGroup[];

export const experience = {
  title: "Professional Experience",
  entries: [
    {
      role: "Web Development Instructor",
      organisation: "Programming Hero",
      duration: "3+ years",
      supportHours: ["11:00 AM–1:00 PM", "9:00 PM–11:00 PM"],
      highlights: [
        "Conducted dedicated student support sessions to guide learners, answer technical questions, and help students overcome learning challenges.",
        "Assisted students with web development and coding problems during live sessions through practical, hands-on explanations.",
        "Reviewed student assignments and provided constructive feedback to improve code quality and problem-solving skills.",
        "Conducted end-of-course mock interviews to help students prepare for technical interviews and evaluate their understanding.",
        "Maintained regular communication with students, particularly those falling behind, to support their learning progress.",
        "Worked across approximately 7 student batches, each with nearly 5,000 enrolled learners.",
      ],
    },
  ],
} satisfies { title: string; entries: readonly ExperienceEntry[] };

export const learning = {
  title: "Learning Journey",
  subtitle: "Current learning focus",
  items: [
    {
      title: "Advanced TypeScript",
      note: "Advanced types, generics, type safety, and maintainable code.",
    },
    {
      title: "Next.js App Router",
      note: "App Router, Server Components, and modern full-stack development.",
    },
    {
      title: "Backend Architecture",
      note: "Node.js, Express.js, REST API design, and scalable backend development.",
    },
    {
      title: "Database Engineering",
      note: "PostgreSQL, relational database design, normalization, and query optimization.",
    },
    {
      title: "ORM & Data Access",
      note: "Prisma ORM and Drizzle ORM, database querying, schema management, and type-safe data access.",
    },
    {
      title: "Authentication & Authorization",
      note: "Secure authentication workflows and access control.",
    },
  ] satisfies readonly LearningFocus[],
};
