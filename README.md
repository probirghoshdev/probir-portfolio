# Probir Ghosh — Portfolio

Single-page personal portfolio for Probir Ghosh, Full-Stack Developer. Built with Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui, Motion, and Lucide React.

Live: https://probir-portfolio.vercel.app

Repo: https://github.com/probirghoshdev/probir-portfolio

## Commands

```bash
npm run dev        # local dev server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run format     # Prettier
npm run test       # Vitest unit/component tests
npm run test:e2e   # Playwright E2E + axe checks (uses installed Chrome)
```

## Stack

- Next.js 16 App Router, React 19, TypeScript
- Tailwind CSS v4 with CSS-first theme tokens
- shadcn/ui (Base UI primitives) for the mobile sheet and shared button styling
- Motion (`motion/react`) for section reveals
- next-themes for dark-first theming with an optional light mode
- Lucide React for interface icons; small inline SVGs for GitHub/LinkedIn brand marks
- Vitest + Testing Library and Playwright + axe-core for verification

## Page structure

One route (`/`) with anchor sections: Hero, About Me, Technical Skills, Professional Experience, Learning Journey, Projects, Contact, and Footer.

All profile facts live in `src/content`; no facts are embedded in components. Empty arrays render designed fallback states rather than filler.

| File                                      | Contents                                                              |
| ----------------------------------------- | --------------------------------------------------------------------- |
| `src/content/site.ts`                     | Profile, navigation, social links, skills, experience, learning focus |
| `src/content/projects.ts`                 | Project list (empty at launch)                                        |
| `src/types/content.ts`                    | Types for every content object                                        |
| `src/app/opengraph-image.tsx`             | Generated typographic share image                                     |
| `src/app/sitemap.ts`, `src/app/robots.ts` | Search metadata                                                       |

## Adding content

### Experience content

`experience.entries[0]` contains the verified Programming Hero role, the `3+ years` duration, the two support-session windows, and six responsibilities. `highlights` renders as the numbered editorial list; `supportHours` renders in the metadata column.

Keep this content limited to verified information. The batch context (approximately 7 student batches, each with nearly 5,000 enrolled learners) must not be converted into a direct student-reach claim or a total of 35,000 learners. Do not add dates, totals, or outcomes without confirmation.

### Learning focus areas

`learning.items` contains the six confirmed current learning focus areas in `src/content/site.ts`. Each entry has a `title` and a concise `note`; the Learning Journey section renders them as an editorial list.

Keep these entries framed as active learning, not professional expertise or mastery. Do not add certifications, achievements, proficiency ratings, or learning milestones without confirmation.

### Adding a project

Add one object to `src/content/projects.ts`. Ordering is featured-first, then `order`, then newest year:

```ts
{
  id: "stable-key",
  slug: "optional-future-route",
  title: "Project name",
  summary: "One or two sentences about what was built.",
  year: "2026",
  role: "Full-Stack Developer",
  stack: ["Next.js", "PostgreSQL"],
  links: { live: "https://...", repo: "https://..." },
  image: { src: "/images/projects/project-name.webp", alt: "Project description" },
  featured: true,
  order: 1,
}
```

The Projects section switches from the empty state to the populated list automatically; no section code changes are needed. Project images are optional and should be placed in `public/images/projects/`. A future `/projects/[slug]` detail route can consume the same data without changing the section.

## Environment

| Variable               | Purpose                                                     |
| ---------------------- | ----------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, OG URLs, sitemap, and robots |

Falls back to `http://localhost:3000` in local development. Set it to the production origin on Vercel before launch.

## Deploy

1. Import the repository into Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to the production origin.
3. Build with `npm run build`; deploy.
4. Verify `/`, `/does-not-exist`, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`.

## Accuracy rules

- No invented projects, metrics, employers, dates, responsibilities, learning milestones, or testimonials.
- Contact is LinkedIn and GitHub only: no email address and no contact form.
- Projects stay empty until real work is ready; no existing GitHub repositories are seeded.
- Coursework must not be presented as professional experience.
- Before adding content, verify it against Probir's own confirmation.

## Verification

- `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:e2e`, `npm run build`
- E2E covers section presence, verified experience content, confirmed learning focus areas, project empty state, theme persistence, mobile sheet navigation, anchor offset, 404, reduced motion, and axe checks in both themes.
- Playwright is configured to use the installed Chrome channel, so no browser download is required on this machine.
