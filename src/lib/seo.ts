import { profile, socialLinks } from "@/content/site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const siteTitle = `${profile.name} — ${profile.role}`;

export const siteDescription = `${profile.role} with 3+ years as a Web Development Instructor at Programming Hero. Works with JavaScript, TypeScript, React, Next.js, Node.js, Express.js, PostgreSQL, and Prisma.`;

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    sameAs: socialLinks.map((link) => link.href),
  };
}
