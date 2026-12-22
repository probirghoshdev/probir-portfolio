export type IconName = "github" | "linkedin";

export type NavItem = {
  label: string;
  href: string;
  index: string;
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: IconName;
};

export type SkillGroup = {
  id: string;
  label: string;
  items: readonly string[];
};

export type ExperienceEntry = {
  role: string;
  organisation: string;
  duration: string;
  supportHours?: readonly string[];
  highlights: readonly string[];
};

export type LearningFocus = {
  title: string;
  note: string;
};

export type Profile = {
  name: string;
  monogram: string;
  role: string;
  statement: string;
  coreStack: readonly string[];
};

export type ProjectLink = {
  live?: string;
  repo?: string;
};

export type Project = {
  id: string;
  slug?: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  stack: readonly string[];
  links?: ProjectLink;
  image?: { src: string; alt: string };
  featured?: boolean;
  order?: number;
};
