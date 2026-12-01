# WD-1 · Personal Portfolio Website

The personal portfolio of **Muhammad Farhan Younas** — data engineer and
project manager, founder of CodeMasters. It introduces him, lists all 15
projects of the portfolio program with full case studies, and lets recruiters
download his CV and contact him. It is the link on his CV, LinkedIn and job
applications.

This is project **1 of 15** in the portfolio program (order: WD-1, DA-1, DE-1,
DA-2, WD-2, DE-4, DA-3, WD-3, DE-2, DA-4, WD-4, DE-3, DA-5, DE-5, WD-5).

## Business problem

Recruiters spend under a minute on a portfolio. Farhan needed one place that
proves, with real numbers and real work, that he can do three jobs: data
analysis, data engineering and web development. The site answers the question
every new client asks — "can you actually do this?" — with delivered work
(29,397 product photos, 8,729-product catalogues, 150+ Fiverr reviews at
4.9 stars) instead of claims.

## Architecture

```
wd-1-portfolio/
├── app/
│   ├── layout.tsx            # Root layout: header + footer + theme provider
│   ├── page.tsx              # Home: hero, stats, skills, featured, how I work, CTA
│   ├── projects/
│   │   ├── page.tsx          # Projects grid: filter tabs + search
│   │   └── [slug]/page.tsx   # Case study: cover, MDX body, links, prev/next
│   ├── about/page.tsx        # About: bio, timeline, education, deliveries
│   ├── resume/page.tsx       # Resume as a web page + CV download
│   ├── contact/page.tsx      # Contact form (client) + mailto fallback
│   ├── api/contact/route.ts  # Resend email route (503 without a key)
│   └── globals.css           # Tailwind v4 + class-based dark mode
├── components/
│   ├── header.tsx            # Sticky header, mobile slide-in menu
│   ├── footer.tsx            # Social icons, copyright, back to top
│   ├── theme-provider.tsx    # next-themes wrapper
│   ├── theme-toggle.tsx      # Dark/light toggle
│   ├── project-card.tsx      # Project card (gradient cover, tags, links)
│   ├── architecture-diagram.tsx  # CSS/SVG diagram for the WD-1 case study
│   ├── screenshot-gallery.tsx    # Lightbox gallery for case studies
│   └── ui/
│       ├── button.tsx        # shadcn-style Button
│       └── badge.tsx         # shadcn-style Badge
├── content/
│   └── projects/             # One MDX case study per project (15 files)
├── lib/
│   ├── projects.ts           # Single source of truth: all 15 projects
│   ├── case-studies.ts       # Static MDX import map (slug → component)
│   └── utils.ts              # cn() class helper
├── mdx-components.tsx        # Shared MDX element styling
├── .env.example              # RESEND_API_KEY (no key committed, ever)
└── public/
    ├── photo.jpg             # Hero photo
    ├── cv.pdf                # CV download
    ├── screenshots/          # Case-study gallery images
    └── favicon.svg
```

- **Routing:** Next.js 15 App Router. Home (`/`), Projects (`/projects`),
  case-study pages (`/projects/[slug]`, 15 slugs, statically generated),
  About, Resume and Contact are all live.
- **Theming:** `next-themes`, class-based dark mode, system default.
- **Animation:** Framer Motion, hero fade-up only — no heavy motion.
- **Data:** one typed file, `lib/projects.ts`. WD-1 is "In progress"; the
  other 14 are honestly "Coming soon" — their case studies are the plan,
  not finished work. No fake live demos, no fake repos: GitHub/live buttons
  are placeholders until the project exists.
- **Contact:** the form posts to `/api/contact`. Without `RESEND_API_KEY`
  the route answers 503 and the page shows a mailto fallback — it never
  pretends a message was sent.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15.5.6 (App Router) |
| Language | TypeScript 5.9 |
| Styling | Tailwind CSS 4.1 |
| Components | shadcn/ui-style (Button, Badge) |
| Animation | Framer Motion 12 (motion-dom pinned to 12.23.23) |
| Theming | next-themes 0.4 |
| Icons | lucide-react |
| Hosting | Vercel (planned) |
| Contact form | Resend 6.41.0 (route stubbed; no key configured yet) |
| Case studies | MDX (@next/mdx 15.5.6, @mdx-js/loader + @mdx-js/react 3.1.1) |

## Setup

Requires Node.js 22+ and npm.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

No environment variables are needed to run the site. The contact form
needs `RESEND_API_KEY` in `.env.local` (see `.env.example`) to actually
send email — without it the form shows a mailto fallback. Never commit
secrets.

## Screenshots

Home page (light mode):

![Home page](docs/screenshots/home-light.png)

Home page (dark mode):

![Home page, dark mode](docs/screenshots/home-dark.png)

Projects page with track filters and search:

![Projects page](docs/screenshots/projects.png)

WD-1 case study (sections, architecture diagram, screenshot gallery):

![WD-1 case study](docs/screenshots/case-study-wd1.png)

A "coming soon" case study (DE-1, honest plan, no fake results):

![Coming-soon case study](docs/screenshots/case-study-coming-soon.png)

About page:

![About page](docs/screenshots/about.png)

Resume page:

![Resume page](docs/screenshots/resume.png)

Contact page (form with the not-configured notice):

![Contact page](docs/screenshots/contact.png)

## Key results so far

- First feature complete: site shell (header/footer, dark/light mode, mobile
  menu), Home page (hero, stats, skills, 6 featured projects, how I work,
  CTA) and Projects page (all 15 cards, track filters, live search,
  "No projects found" state).
- Second feature complete: MDX case-study pages for all 15 projects (WD-1
  real; the other 14 honest "coming soon" plans), About, Resume and Contact
  pages, Resend route stubbed with a mailto fallback when no key is set.
- `npm run lint` and `npm run build` pass cleanly; all 24 routes verified
  returning 200 from the production server; 37 Playwright checks passed
  (sections, gallery lightbox, coming-soon honesty, contact form state).

## What I would improve next

- Real cover screenshots per project as each one is built (gradient covers
  are placeholders, not screenshots).
- Resend API key so the contact form actually sends (needs a verified
  sender domain for production use).
- Vercel deploy + custom domain; Open Graph images; Lighthouse pass.
