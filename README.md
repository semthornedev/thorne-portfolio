# Sem Thorne — Developer Portfolio

A futuristic, responsive personal portfolio built with **React 19 + TypeScript + CSS Modules** (Vite).
Deep navy/black theme with electric-blue and cyan accents, smooth inertial scrolling, scroll-triggered
reveals, light/dark themes and a live information panel on desktop.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run cv         # regenerate the downloadable CV (public/Sem-Thorne-CV.pdf)
npm run build      # regenerate the CV, type-check, and build into /dist
npm run preview    # serve the production build locally
```

## Downloadable CV

Visitors can download a PDF CV from the navbar ("CV"), the hero ("Download CV") and the contact section.

The PDF is **generated from the same data file as the website** by
[`scripts/generate-cv.tsx`](scripts/generate-cv.tsx) (using `@react-pdf/renderer`), so the CV and the
site never drift apart:

- `npm run cv` writes `public/Sem-Thorne-CV.pdf`. It also runs automatically before every `npm run build`.
- After editing `src/data/portfolio.ts`, run `npm run cv` (or restart with a build) to refresh the PDF.
- Choose what goes on the CV in the `cv` block of the data file: summary, photo on/off, which projects
  (`projectIds`), languages and an optional portfolio link.
- The script prints a warning if the CV still contains placeholder values such as `20XX`.
- To offer a hand-made CV instead, put your PDF in `/public` and point `profile.resumeUrl` at it
  (and remove the `prebuild` script from `package.json`).

## Updating your content

**Everything you see on the site lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).**
You never need to touch the components to change text, links, skills, projects or experience.

Search that file for `PLACEHOLDER` to find values that still need real details:

| What | Where in `portfolio.ts` | Notes |
| --- | --- | --- |
| Name, roles, intro, photo, location | `profile` | `roles` rotate under your name in the hero |
| Phone numbers | `profile.phones` | Hidden while empty; main number first |
| Address | `profile.address` | Contact section and CV; falls back to `profile.location` when empty |
| CV download | `profile.resumeUrl`, `cv` | Points at the generated CV — see [Downloadable CV](#downloadable-cv) |
| Social links | `socials` | `icon` must be one of the names in `src/types/portfolio.ts` → `IconName` |
| About text, highlight cards, quick facts, code window | `about` | |
| Skills | `skillCategories` | `level`: `'Core Mastery' \| 'Advanced' \| 'Proficient'`; `featured: true` shows it in the default filter |
| Projects | `projects` | Array order = display order. Each project shows an illustrated mock-up set by `preview` (`dashboard`, `finance`, `store`, `procurement`, `workforce`, `hospital`, `inventory`, `marketplace`, `mobile`, `booking`, `tree`). To use a real screenshot instead, put it in `/public/projects` and set `image` |
| Experience & education | `experience` | Use `kind: 'education'` for schools |
| Contact form | `contact.formEndpoint` | Empty = opens the visitor's email app. Set a JSON endpoint (e.g. Formspree) to send directly |
| Section titles & descriptions | `sections` | Also used in the nav and the desktop info panel |

TypeScript checks the data against [`src/types/portfolio.ts`](src/types/portfolio.ts), so a typo or a
missing field shows up as an error in your editor and in `npm run build`.

### Theme

- Colours, fonts, radii and spacing are CSS variables at the top of [`src/styles/global.css`](src/styles/global.css)
  (`:root` / `[data-theme='light']` and `[data-theme='dark']`).
- The default theme for first-time visitors is set by `DEFAULT_THEME` in [`index.html`](index.html)
  (`'light'`, `'dark'` or `'system'`). It is currently `'light'`. The visitor's choice is remembered.

### Page title / SEO

`site.title` and `site.description` in the data file are applied at runtime. Also update the static
`<title>` and `<meta name="description">` in `index.html` so search engines and link previews see them.

## Project structure

```
scripts/generate-cv.tsx        ← builds the CV PDF from the data file
src/
├── data/portfolio.ts          ← all content (edit this)
├── types/portfolio.ts         ← content types + icon names
├── styles/global.css          ← design tokens, base styles, reduced-motion rules
├── context/SmoothScroll.tsx   ← Lenis smooth scrolling + section navigation
├── hooks/                     ← useInView, useActiveSection, useTheme, useScrollFrame, …
├── utils/                     ← small helpers (class names, formatting, cursor spotlight)
└── components/
    ├── layout/                ← Navbar, InfoPanel, Footer, Backdrop
    ├── sections/              ← Hero, About, Skills, Projects, Experience, Contact
    └── ui/                    ← reusable pieces: Section, Reveal, Button, Icon, TagList, …
```

Each component has a co-located `*.module.css` file, so styles stay scoped and easy to find.

## Accessibility & performance notes

- Skip link, semantic landmarks, visible focus styles, labelled icon buttons and form fields with inline errors.
- Navigation moves keyboard focus to the target section; the project details use a native `<dialog>`.
- `prefers-reduced-motion` disables smooth scrolling, reveals and looping animations.
- One shared `IntersectionObserver` drives all reveals; scroll-linked effects run once per animation frame
  and write directly to CSS variables. The info panel only renders on screens ≥ 1280px wide.
- No heavy shadows: depth comes from 1px borders, subtle gradients and glow lines.
