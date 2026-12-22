# Phase 1 Plan — Probir Ghosh Personal Portfolio

**Status:** Approved — Phase 1 implemented  
**Workspace:** `D:\l2b8-next-level-web-dev\career-rebuild\probir-portfolio`  
**Current state:** Single-page portfolio implemented with Next.js 16.5.3, TypeScript, Tailwind CSS v4, shadcn/ui, Motion, and Lucide React. Verified experience responsibilities are published; Projects and Learning launch in their designed empty states, and learning focus items remain to be supplied.  
**Supersedes:** The previous project-case-study plan. Existing GitHub repositories are explicitly excluded from this portfolio.

---

## 1. Scope and Guardrails

### Phase 1 objective

Build a premium, modern, single-page personal portfolio for **Probir Ghosh**, focused exclusively on his profile as a Full-Stack Developer and his confirmed background. It is designed to look complete before any projects exist, while making future projects a data-only addition.

### Confirmed facts

| Fact | Value |
|---|---|
| Name | Probir Ghosh |
| Professional title | Full-Stack Developer |
| GitHub | `https://github.com/probirghoshdev` |
| LinkedIn | `https://linkedin.com/in/probirghoshdev/` |
| Experience | 3+ years as a Web Development Instructor at Programming Hero |
| Core skills | JavaScript, TypeScript, React, Next.js, Node.js, Express.js, PostgreSQL, Prisma |
| Contact channels | LinkedIn and GitHub only |
| Experience treatment | Role + duration + 2–3 verified highlights supplied by Probir; no exact dates |
| Learning treatment | 3–4 current learning focus areas with short notes supplied by Probir |
| Projects treatment | Empty by default; tasteful "Projects coming soon" state |

### Strict content guardrails

- Do not feature or reference any existing GitHub repository as a project.
- Do not invent projects, project counts, statistics, outcomes, testimonials, client names, dates, responsibilities, or learning milestones.
- Do not treat the Excel/PostgreSQL coursework or any other coursework as professional experience.
- Do not add a public email, contact form, or email service; contact is LinkedIn and GitHub only.
- Do not add stock photography, fake UI screenshots, fake terminal windows, or placeholder cards that resemble real projects.
- Copy must be traceable to the facts above. Where content is pending, the UI uses an honest fallback state rather than filler.

---

## 2. Single-Page Architecture and Sections

The site is one route, `/`, with anchored sections. Header and footer frame the page. No `/work`, `/about`, `/projects/[slug]`, blog, or other page routes in Phase 1.

### Section map

| Order | Section | Anchor | Purpose | Content source | Empty/fallback behaviour |
|---|---|---|---|---|---|
| Chrome | Header | — | Wordmark, section navigation, theme toggle, mobile menu | `navigation` in `site.ts` | Fixed links; no hidden mobile menu |
| 1 | Hero | `#top` | Establish name, role, teaching background, core stack, and primary links | `profile` in `site.ts` | Always present; no project CTA that implies projects exist |
| 2 | About Me | `#about` | Concise factual introduction and at-a-glance professional facts | `about` in `site.ts` | Always present using confirmed facts only |
| 3 | Technical Skills | `#skills` | Show depth across languages, frontend, backend, and data without bars or ratings | `skillGroups` in `site.ts` | Always present; exact supplied skills only |
| 4 | Professional Experience | `#experience` | Present the Programming Hero instructor role and verified highlights | `experience` in `site.ts` | If highlights are pending, show role, organisation, and duration only |
| 5 | Learning Journey | `#learning` | Show what Probir is currently learning, in a focused editorial list | `learningFocus` in `site.ts` | If focus entries are pending, show a restrained "Learning notes coming soon" state; no invented topics |
| 6 | Projects | `#projects` | Reserve a credible showcase location for future work | `projects` in `projects.ts` | If array is empty, show the designed "Projects coming soon" state |
| 7 | Contact | `#contact` | Make the two approved contact paths prominent | `socialLinks` in `site.ts` | Always present with LinkedIn and GitHub only |
| Chrome | Footer | — | Compact navigation and identity close | `site.ts` | No marketing claims or fake copyright data; year generated from build date |

### Section IDs and numbering

- Section labels use mono index markers: `01 / About`, `02 / Skills`, `03 / Experience`, `04 / Learning`, `05 / Projects`, `06 / Contact`.
- Header navigation uses anchor links in the same order as the DOM.
- Every section gets `scroll-margin-top` equal to the sticky header height so anchored headings are not obscured.

### Detailed content direction

#### Header

- Left: simple typographic wordmark `Probir Ghosh` with a small `PG` monogram mark; no logo image required.
- Center/right: About, Skills, Experience, Learning, Projects, Contact.
- Right: accessible light/dark toggle.
- Mobile: wordmark + theme toggle + menu button; navigation opens in a shadcn `Sheet`.
- Active section can be highlighted with a small `aria-current="location"` treatment via a lightweight IntersectionObserver hook. Links remain plain anchors and work without it.
- No résumé button in Phase 1 because no résumé asset was supplied.

#### Hero

- Layout: asymmetric 12-column editorial composition.
  - Main column: eyebrow `Full-Stack Developer`, oversized serif name `Probir Ghosh`, and a concise factual statement derived from supplied facts.
  - Side rail: compact monospaced metadata such as `Experience — 3+ years instructing at Programming Hero` and `Core stack — JavaScript / TypeScript / React / Next.js / Node.js / Express.js / PostgreSQL / Prisma`.
- Primary CTA: `View experience` → `#experience`.
- Secondary CTA: `Connect on LinkedIn` → provided LinkedIn URL.
- GitHub and LinkedIn links remain visible as text/icon links.
- No "Available for opportunities", location, years-in-industry, or project claims unless Probir supplies them later.
- No hero photo required. The typographic treatment is the intended visual identity.

#### About Me

- Editorial split: narrative on the left (7 columns), compact fact ledger on the right (5 columns).
- Narrative uses only confirmed information: Full-Stack Developer; 3+ years as a Web Development Instructor at Programming Hero; works with JavaScript, TypeScript, React, Next.js, Node.js, Express.js, PostgreSQL, and Prisma.
- Side ledger repeats factual landmarks: `Role`, `Experience`, `Core stack`. No proficiency scores or years of tool-specific experience.
- Avoid turning the section into a long invented personal story. A short, clear paragraph is sufficient and can be expanded later with Probir's own words.

#### Technical Skills

- "Capability ledger" instead of cards, badges, progress bars, or ratings.
- Four numbered rows with hairlines:

| Group | Items |
|---|---|
| Languages | JavaScript, TypeScript |
| Frontend | React, Next.js |
| Backend | Node.js, Express.js |
| Data | PostgreSQL, Prisma |

- Each row pairs a large serif category label with a compact monospaced item list and a short factual descriptor if supplied later.
- Only the listed skills appear. Do not add libraries, cloud providers, testing tools, or soft skills that are not supplied.
- Tailwind CSS is part of this website's implementation stack; it is not added to the public skills list unless Probir approves it as a stated skill.

#### Professional Experience

- One entry only: `Web Development Instructor` at `Programming Hero`, duration `3+ years`.
- No exact start/end dates, no "promoted to", no invented responsibilities or achievements.
- Highlights are a data-driven string array. When supplied (2–3 verified bullets), render them as a numbered editorial list; if empty, render only title, organisation, and duration.
- Layout: a timeline-like editorial block with a thin vertical rule, metadata column, and content column. It should not look like a generic glass card.
- Coursework must never appear here; it has no place on this Phase 1 site unless Probir explicitly adds it elsewhere later.

#### Learning Journey

- Titled "Learning Journey" with a subtitle such as "Current focus" or "What I'm exploring now"; final wording should not imply completed courses or certifications unless supplied.
- Data-driven `learningFocus` array: each entry has a title and a short note.
- Typical layout: horizontal editorial rows with mono index, serif title, and short sans-serif description; on mobile, rows stack.
- If the array is empty, show a restrained typographic empty state ("Learning notes coming soon") rather than filling the section with invented topics.
- When supplied, show 3–4 items only; no progress percentages, course-completion badges, or unverified credentials.

#### Projects — empty state and future architecture

- Initially `projects` is an empty typed array. The section heading and design are present, but no project cards exist.
- Empty state: a large editorial statement, "Projects coming soon", paired with a short factual line such as "New work will be added here as it's completed." No fake thumbnails, fake counts, fake links, or greyed-out project cards.
- Visual treatment can use the oversized serif type, a hairline frame, a mono `Index 05 / 00 entries` marker, and the vermilion accent as a small rule/dot. It should feel intentional, not like a missing asset.
- The empty state is server-rendered and accessible as normal content.

**Data-driven contract**

Create one centralized file: `src/content/projects.ts`.

Each future project will follow a typed shape similar to:

- `id` — stable unique key
- `slug` — optional, for a future dedicated detail route
- `title`
- `summary`
- `year`
- `role`
- `stack` — string array
- `links` — optional `{ live?, repo? }`
- `image` — optional `{ src, alt }`
- `featured` — optional boolean
- `order` — optional numeric ordering

When `projects` is empty, `ProjectsSection` renders `ProjectsEmptyState`. When non-empty, it renders the same section with reusable `ProjectList` / `ProjectCard` components built from the exact same data; no section rewrite is required. `getProjects()` in `src/lib/projects.ts` handles deterministic ordering.

**Adding a future project**

1. Add one object to `src/content/projects.ts`.
2. Optionally add an image under `public/images/projects/`.
3. The Projects section automatically switches from the empty state to the populated list.
4. If a project should later have a full case-study page, add `/projects/[slug]` consuming the same object; Phase 1 does not create that route.

The populated card path will be covered by component tests using fixture data, not by fake production content.

#### Contact

- Direct, typographic section headed "Let's connect."
- Two large link rows: LinkedIn (with handle `probirghoshdev`) and GitHub (with handle `probirghoshdev`).
- No email, no contact form, no server action, no third-party form service.
- External links open in a new tab with clear accessible labels and safe `rel` attributes.
- Optional orientation text must be factual and non-promissory; avoid "available for freelance" or similar unless supplied.

#### Footer

- Compact wordmark and role.
- Repeat nav links and LinkedIn/GitHub links.
- `© [current year] Probir Ghosh` generated automatically.
- Small line: `Built with Next.js, TypeScript, Tailwind CSS, Motion, and shadcn/ui.` This is true for the site itself.
- No invented taglines or contact details.

---

## 3. Design System — Technical Editorial

### Direction

**Engineering notebook meets design annual.** Large, sharp serif headlines; precise sans-serif body; monospaced labels and metadata; fine hairlines; asymmetric grid; a single vermilion accent. It should read as authored and calm, not like a SaaS landing page or a terminal gimmick.

### Avoid

- Purple/blue gradients, glowing borders, heavy glassmorphism.
- Identical feature-card grids, skill percentage bars, animated counters, badge walls.
- Fake terminal windows, typing effects, stock 3D characters, generic abstract blobs.
- Hover-only information, endless parallax, scroll-jacking, cursor followers.
- Big rounded pills on every label; heavy shadows.

### Color tokens

Semantic CSS variables, dark-first. Raw hex values do not appear inside components.

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--background` | `#0C0D0F` | `#F4F1E9` | Page canvas |
| `--surface` | `#15171A` | `#FFFDF8` | Media/panel surfaces |
| `--surface-raised` | `#1C1F23` | `#FFFFFF` | Menus, overlays |
| `--foreground` | `#F3F0E8` | `#171717` | Primary text |
| `--muted-foreground` | `#A3A8AF` | `#62605A` | Secondary text, metadata |
| `--border` | `#2C3036` | `#D8D2C5` | Hairlines and dividers |
| `--accent` | `#FF5A36` | `#B93B1D` | Action, markers, highlights |
| `--accent-hover` | `#FF7654` | `#9F3117` | Hover/pressed accents |
| `--accent-foreground` | `#160906` | `#FFF8F2` | Text on accent fills |
| `--ring` | `#FF8E73` | `#8F2D16` | Focus outlines |
| `--code-bg` | `#101215` | `#ECE7DC` | Code/technical notations |

- Accent used sparingly: active marker, primary CTA, small rules, selection, link emphasis.
- Every text pairing is checked against WCAG AA (4.5:1 for normal text).
- Selection color uses accent at low opacity.

### Typography

All fonts are open-source, self-hosted through `next/font/google`, Latin subset, `display: swap`.

| Role | Family | Scale / treatment |
|---|---|---|
| Display / hero / section titles | Instrument Serif, 400 | Hero `clamp(4rem, 10vw, 9.5rem)`; section titles `clamp(2.35rem, 5vw, 4.75rem)`; line-height 0.92–1.0; slight negative tracking |
| Subtitles / headings | Instrument Sans, 600 | 1.25–1.75rem; line-height 1.2 |
| Body / UI | Instrument Sans, 400/500 | 1rem/1.7; reading column 1.0625–1.125rem/1.75; max 70ch |
| Small / captions | Instrument Sans, 400/500 | 0.875rem/1.5 |
| Labels / metadata | JetBrains Mono, 400/500 | 0.75rem; uppercase; ~0.12em tracking; tabular numerals |
| Technical lists | JetBrains Mono, 400 | 0.875rem/1.7 |

- Serif = expression; sans = reading; mono = metadata only.
- No fourth font, no all-caps body copy.
- Headings use `text-wrap: balance` where supported.

### Spacing, grid, shape

- Base spacing: 4px. Core scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160.
- Section block rhythm: `clamp(4.5rem, 8vw, 8.5rem)`.
- Container max width: 1320px; content width: 1120px; reading width: 70ch / ~720px.
- Gutters: `clamp(1.25rem, 4vw, 4rem)`.
- Grid: 4 columns mobile, 8 tablet, 12 desktop. Prefer 7/5, 8/4, or 9/3 splits over symmetric centered stacks.
- Radius: 2px for editorial frames/controls, up to 8px for sheet/overlay. No large rounded cards.
- Borders: 1px hairline; 2px focus/selected indicator.
- Breakpoints: Tailwind defaults 640 / 768 / 1024 / 1280 / 1536px.
- Touch targets: at least 44px on mobile; visible focus rings.

### Signature visual language

- Oversized serif section titles with small mono section indexes and short hairline rules.
- Skills presented as a ledger/table, not cards or pills.
- Experience as an annotated timeline block.
- Projects empty state as a designed typographic intermission, not a dashed placeholder.
- Subtle technical notation (`01`, `02`, small arrows, thin brackets) as ornament only; never at the expense of clarity.

### Motion

- Use `motion` (`motion/react`) for restrained orchestration; CSS for hover/focus underline and arrow movement.
- Hero: subtle staggered reveal of name and supporting line on load.
- Sections: short fade/translate when entering view, once only; must be progressive enhancement and must not hide content if JavaScript is unavailable.
- Theme toggle: subtle icon transition.
- Header nav: underline/marker transition; mobile sheet handled by Radix/shadcn.
- Avoid section entrance animations that cause layout shift or delay reading.
- Respect `prefers-reduced-motion`: content visible immediately, no transforms or stagger.
- Use `LazyMotion` + `m` components where practical to keep initial JavaScript small.

### Accessibility

- WCAG 2.2 AA target.
- One `h1` in hero; section headings `h2`; group titles `h3`.
- Skip link to `#main-content` as first focusable item.
- Semantic landmarks: `header`, `nav`, `main`, section elements, `footer`.
- Keyboard-operable mobile sheet with focus trap, Escape, and focus restoration.
- Active section indicator uses `aria-current="location"` and is additive.
- Theme toggle has a clear accessible name and exposes current state.
- External links have discernible names and safe `rel` attributes.
- Contrast checks in both themes; no color-only meaning.
- Test at 200% zoom and 320px width.

---

## 4. Technical Architecture

### Rendering and framework

- Next.js App Router, current stable release, TypeScript strict mode.
- Single statically rendered route: `src/app/page.tsx`.
- Server components by default. No API routes, database, authentication, or runtime data fetching.
- Client islands only for:
  - Theme toggle.
  - Mobile navigation sheet.
  - Active-section anchor highlighting via IntersectionObserver.
  - Motion/reveal wrapper.
- `layout.tsx` owns fonts, theme provider, header/footer, skip link, and global metadata.
- Native anchor scrolling with `scroll-behavior: smooth` only under `prefers-reduced-motion: no-preference` and `scroll-margin-top` offsets.

### Content layer

- `src/content/site.ts` — single source for profile, navigation, social links, skills, experience, and learning focus.
- `src/content/projects.ts` — single centralized project list, initially `[]`.
- `src/types/content.ts` — TypeScript types for all content objects.
- Type safety via `satisfies` / typed arrays so missing required fields fail typecheck. No runtime CMS or content parser is needed.
- Components receive typed data; no profile facts are hard-coded inside JSX.
- Optional content arrays (`experience.highlights`, `learningFocus`, `projects`) have explicit, honest fallback states.

### Design-system implementation

- Tailwind CSS v4 with CSS-first `@theme` tokens; no legacy JS theme config unless a plugin requires it.
- shadcn/ui initialized in the project; only needed primitives installed:
  - `Button` (or a link-styled wrapper) for CTAs.
  - `Sheet` for mobile navigation.
  - `Tooltip` for icon-only controls if used.
  - `Separator` only if it materially reduces duplicated CSS; otherwise hairlines stay utility-based.
- `cn()` utility (`clsx` + `tailwind-merge`).
- Lucide React for icons; decorative icons `aria-hidden`; icon-only buttons have labels.
- Brand perception: GitHub/LinkedIn may use Lucide marks if available, otherwise minimal inline brand SVGs.

### Theme

- `next-themes`, class strategy, dark default.
- `enableSystem` disabled for consistent dark-first identity; user's explicit choice is persisted.
- HTML hydration handled to avoid flash.
- Both themes are independently checked; light is not an automatic inversion.

### SEO and metadata

- Static metadata: title `Probir Ghosh — Full-Stack Developer`, factual description, canonical origin via `NEXT_PUBLIC_SITE_URL`.
- Open Graph/Twitter image generated with `next/og` using the same typography, dark canvas, name, role, and confirmed experience line. No stock imagery.
- `sitemap.ts` (root URL) and `robots.ts`.
- JSON-LD `Person` with name, jobTitle, and approved social links only. No fake employer history, alumni status, or achievements.
- Favicon: simple typographic `PG` monogram SVG.
- `NEXT_PUBLIC_SITE_URL` required for production-only canonical URLs; localhost fallback for local development.

### Images and assets

- No photos or project visuals in Phase 1.
- If Probir later supplies a portrait, use a local optimized image with `next/image`; no remote hotlinks.
- Future project images live in `public/images/projects/` and use explicit dimensions/alt text.
- Generated OG image is code-rendered, not an external asset.

### Security and privacy

- No forms, secrets, database, or user data in Phase 1.
- Only environment value is the public site URL.
- Theme preference is the only localStorage value.
- External links use `rel="noopener noreferrer"` where opening a new tab.
- No third-party analytics or scripts at launch unless separately requested.

### Dependencies

**Runtime**

- `next`, `react`, `react-dom`
- `motion`
- `lucide-react`
- `next-themes`
- `class-variance-authority`, `clsx`, `tailwind-merge`
- Radix packages pulled in only for installed shadcn components

**Development**

- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`
- `tailwindcss`, `@tailwindcss/postcss`, `tw-animate-css` if required by shadcn output
- `eslint`, `eslint-config-next`
- `prettier`, `prettier-plugin-tailwindcss`
- `vitest`, `jsdom` (or `happy-dom`), `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`
- `@playwright/test`, `@axe-core/playwright`

**Explicitly not included**

- No MDX/content framework, CMS, Zod, database, Prisma, Express, or contact-form/email library in the portfolio itself.
- No project carousel, chart library, icon library beyond Lucide, or second animation library (`framer-motion` is not installed alongside `motion`).
- No GitHub API integration or live GitHub widgets.

---

## 5. Component Architecture

| Layer | Components | Responsibility |
|---|---|---|
| **UI primitives** (`src/components/ui`) | shadcn `Button`, `Sheet`, optional `Tooltip`; separators via CSS utilities | Accessible primitives owned in-house |
| **Common** (`src/components/common`) | `Container`, `Section`, `SectionHeading`, `SectionReveal`, `EditorialRule`, `ButtonLink`, `SocialLink`, `ThemeProvider`, `MotionProvider` | Layout rhythm, section headings, motion safety, link conventions |
| **Layout** (`src/components/layout`) | `SiteHeader`, `DesktopNav`, `MobileNav`, `ThemeToggle`, `SiteFooter`, `SkipLink` | Sticky chrome and navigation |
| **Sections** (`src/components/sections`) | `HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`, `LearningSection`, `ProjectsSection`, `ContactSection` | Compose typed content into one editorial narrative |
| **Projects** (`src/components/projects`) | `ProjectsEmptyState`, `ProjectList`, `ProjectCard` | Empty-state design and future populated collection; no section rewrite needed |
| **Hooks** (`src/hooks`) | `useActiveSection` if added | Lightweight active anchor highlighting without affecting semantics |

### Component rules

- Content in, presentation out; section components receive data and never embed profile claims.
- Server components by default; `"use client"` only on stateful islands.
- One shared `Section` primitive enforces anchor id, header offset, padding and indexing.
- One motion wrapper enforces reduced-motion and no-JS-safe visibility.
- Future project card variants reuse the same design tokens and layout logic; no bespoke per-project layout.
- Page route is a thin composition of section components.

---

## 6. Folder Structure

```text
probir-portfolio/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                 # Fonts, providers, header/footer, skip link
│  │  ├─ page.tsx                   # Single-page section composition
│  │  ├─ globals.css                # Tailwind import, theme tokens, base styles
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ opengraph-image.tsx
│  │  └─ icon.svg
│  ├─ components/
│  │  ├─ ui/                        # shadcn primitives actually used
│  │  ├─ common/                    # Container, Section, reveal, links, providers
│  │  ├─ layout/                    # Header, nav, theme toggle, footer
│  │  ├─ sections/                  # Seven page sections
│  │  ├─ projects/                  # Empty state, future ProjectList/ProjectCard
│  │  └─ mdx/                       # Not used in Phase 1
│  ├─ content/
│  │  ├─ site.ts                    # Profile, nav, socials, skills, experience, learning
│  │  └─ projects.ts                # Centralized projects array (empty at launch)
│  ├─ hooks/
│  │  └─ use-active-section.ts      # If implemented; small client hook
│  ├─ lib/
│  │  ├─ motion.ts                  # Shared easing/duration tokens
│  │  ├─ projects.ts                # sort/select helpers for future projects
│  │  ├─ seo.ts                     # Metadata and JSON-LD helpers
│  │  └─ utils.ts                   # cn() and pure helpers
│  └─ types/
│     └─ content.ts                 # Project, SkillGroup, ExperienceEntry, LearningFocus types
├─ public/
│  └─ images/
│     └─ projects/                  # Empty until real project images are added
├─ tests/
│  ├─ unit/                         # Content selectors, components, empty/populated states
│  └─ e2e/                          # Navigation, theme, accessibility, responsive journeys
├─ PROJECT_PLAN.md                  # Replaced after approval with the updated plan
├─ components.json
├─ eslint.config.*
├─ next.config.ts
├─ package.json
├─ postcss.config.mjs
├─ tsconfig.json
└─ ...                              # lockfile, formatting config, env example
```

### Rules

- `src/app` contains route composition and metadata only.
- Sections live in `src/components/sections`; they do not import from `src/app`.
- All editable facts live in `src/content`.
- `public/images/projects` is not referenced until the Projects section has real data.
- No catch-all utility folder, no global state library.

---

## 7. Development Roadmap

No time estimates. Each phase ends when its exit criteria are met.

### Phase 0 — Approval and planning handoff

- Replace the old `PROJECT_PLAN.md` with this approved plan.
- Record the confirmed facts and pending content inputs in it.
- Confirm no application code has been created before approval.

**Exit:** Updated `PROJECT_PLAN.md` exists; old project-showcase requirements are removed.

### Phase 1 — Foundation and theme system

- Scaffold Next.js App Router with current stable release, TypeScript strict, Tailwind CSS v4, shadcn/ui, Git, npm, lint/format/test configuration.
- Configure fonts and semantic tokens for dark and light.
- Build root layout shell: skip link, theme provider, header/footer placeholders.
- Add theme toggle and mobile Sheet navigation.
- Add favicon, metadata defaults, 404 page, base scripts.

**Exit:** `dev` runs; build, lint, and typecheck pass; dark/light toggling works without flash; mobile menu keyboard-operable.

### Phase 2 — Content architecture and shared primitives

- Create `types/content.ts`, `content/site.ts`, empty `content/projects.ts`.
- Create `lib/projects.ts` with deterministic ordering and fixture-safe selectors.
- Build `Container`, `Section`, `SectionHeading`, `EditorialRule`, `ButtonLink`, `SocialLink`, `SectionReveal`, providers.
- Implement Projects empty state and populated ProjectList/ProjectCard behind data.
- Add unit tests for selectors and both Projects states using fixture data.

**Exit:** Adding a test project object causes the populated state to render with no section edits; invalid shapes fail typecheck; production data contains no fake projects.

### Phase 3 — Single-page section build

- Build Hero, About, Skills, Experience, Learning, Projects, Contact, Footer using typed content.
- Wire header anchor navigation and active-section highlighting.
- Implement responsive layouts and typography from the design system.
- Add honest fallback states for experience highlights and learning focus until supplied.
- Add base copy from confirmed facts only and review for claim accuracy.

**Exit:** All eight requested sections are present and responsive; Projects shows the coming-soon state; null/empty content never shows invented filler.

### Phase 4 — Motion, SEO and accessibility

- Add restrained hero/section reveals and theme/menu micro-interactions.
- Verify reduced-motion and no-JS-safe visibility.
- Generate typographic OG image, sitemap, robots, JSON-LD, canonical metadata.
- Run axe, keyboard, focus, contrast, 200% zoom and 320px viewport checks.

**Exit:** No serious/critical axe violations; skip link, anchors, mobile sheet and theme toggle work by keyboard; metadata renders correctly; no content blocked by animation.

### Phase 5 — QA and launch readiness

- Complete unit, component and Playwright tests: anchors, theme persistence, mobile nav, empty Projects state, populated fixture path, 404.
- Run production build and fit within performance/quality budgets.
- Deploy to Vercel; configure `NEXT_PUBLIC_SITE_URL`; verify preview and production.
- Add README instructions: how to add a project to `src/content/projects.ts`, how to replace OG/site URL, how to verify content before publishing.
- Replace residual placeholder copy only with Probir-supplied facts.

**Exit:** Build/tests pass; mobile and desktop journeys pass; Lighthouse/quality gates met; site has no unverified claims; deployment instructions documented.

---

## 8. Verification and Quality Gates

### Scripts

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`
- `npm run typecheck`
- `npm run format:check`
- `npm run test` (Vitest)
- `npm run test:e2e` (Playwright)

### Automated checks

- **Unit/component:** typed content loaders; `getProjects()` ordering; Projects empty state; Projects with fixture array; Skills groups render; Experience fallback without highlights; Learning fallback without entries; external link attributes.
- **E2E:** header anchors jump to correct sections; mobile menu open/close/Escape/focus return; theme toggles and persists; no horizontal scroll; Projects coming-soon is visible; 404 works; reduced-motion content remains visible.
- **Accessibility:** axe on the single page in dark and light themes.
- **CI:** lint, typecheck, unit tests and production build on pushes/PRs; E2E on preview/main.

### Manual review

- Widths: 320, 375, 768, 1024, 1440, 1920px.
- Chrome, Firefox, Safari; mobile-width iOS/Android emulation.
- Keyboard-only journey: skip link, nav, mobile sheet, theme toggle, social links.
- Screen-reader landmarks/headings; zoom 200%; reduced-motion; no-JS fallback still shows content (preferably verified by disabling JS).
- Verify every claim against the confirmed-facts list.
- Verify no existing GitHub repo, fake project, fake metric, or unverified achievement appears anywhere in the UI or metadata.

### Quality budgets

- Lighthouse mobile targets: Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100.
- First-load JS: keep the home route under 180 KB gzipped; check route output before launch.
- Font payload: ≤ 150 KB transferred for used Latin subsets.
- CLS: ≤ 0.05.
- No third-party requests on initial load.
- No serious/critical axe violations.

---

## 9. Content Still Needed

These are content inputs, not architecture blockers. Until they arrive, the site uses the honest fallback states described above.

| Input | Used in | Priority |
|---|---|---|
| 2–3 verified responsibility/highlight bullets for Programming Hero | Professional Experience | Required for selected experience treatment |
| 3–4 current learning focus areas with short notes | Learning Journey | Required for selected learning treatment |
| Production domain / canonical URL | Metadata, OG URLs, sitemap | Required before production launch; localhost is fine during development |
| Optional: professional portrait | About/Hero only if desired; not required because design is typographic | Optional |
| Optional: location | Footer/About; do not add unless supplied | Optional |
| Optional: résumé PDF | Not in Phase 1 scope; can be added to contact/header later | Deferred |

Explicitly **not** requested/used: public email, contact form, testimonials, project entries, existing GitHub repositories, or fabricated metrics.

---

## 10. Execution After Approval

On approval:

1. Replace the repository's old `PROJECT_PLAN.md` with this updated plan.
2. Implement Phases 1–5 of the single-page portfolio using only confirmed content.
3. Keep the Projects empty state as the launch state; do not seed projects.
4. Use truthful fallbacks until the experience highlights and learning focus items are supplied; never invent them.
5. Run the verification suite and report actual results, including any remaining content gaps.
