# Probir Ghosh — Portfolio

Single-page portfolio for Probir Ghosh, Full-Stack Developer. Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui.

Live: _pending first deployment_

## Commands

```bash
npm run dev        # local dev server
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run test       # vitest
```

## Content

All profile facts live in `src/content`, never in components. Empty arrays render a designed fallback state rather than filler.

| File | Contents |
| --- | --- |
| `src/content/site.ts` | Profile, navigation, social links, skills, experience, learning focus |
| `src/content/projects.ts` | Project list (empty at launch) |
| `src/types/content.ts` | Types for every content object |

### Adding experience highlights

`experience.entries[0].highlights` is `[]` until verified bullets are supplied. Add them and they render as a numbered editorial list:

```ts
highlights: [
  "Verified responsibility or outcome.",
  "Another verified responsibility or outcome.",
],
```

### Adding learning focus areas

`learning.items` is `[]`. Add 3–4 entries to replace the "Learning notes coming soon" state:

```ts
items: [
  { title: "Topic", note: "One short sentence on what you are working through." },
],
```

### Adding a project

Add one object to `src/content/projects.ts`. Ordering is featured-first, then `order`, then `year`:

```ts
{
  id: "stable-key",
  title: "Project name",
  summary: "One or two sentences.",
  year: "2026",
  role: "Full-Stack Developer",
  stack: ["Next.js", "PostgreSQL"],
  links: { live: "https://...", repo: "https://..." },
  order: 1,
}
```

The Projects section switches from the empty state to the populated list automatically. No section code changes.

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, OG URLs, sitemap, robots |

Falls back to `http://localhost:3000` when unset. Set it to the production origin on Vercel.

## Deploy

```bash
vercel --prod
```

Set `NEXT_PUBLIC_SITE_URL` to the deployment origin in the Vercel project before promoting to production.

## Accuracy rules

- No invented projects, metrics, employers, dates, responsibilities, or testimonials.
- Contact is LinkedIn and GitHub only: no email address, no contact form.
- Projects ship empty until real work exists.
