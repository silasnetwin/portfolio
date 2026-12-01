# AGENTS.md

Guidance for AI agents and humans working in this repository.

## What this project is

A static personal portfolio for **Silas (silas9k)**, built with React 19, TypeScript, Vite 8 and
Tailwind CSS 4. It targets `https://portfolio.silasnet.win` on GitHub Pages. There is no backend.

## Hard rules

1. **Never fabricate content.** No invented employment, clients, revenue, awards, testimonials,
   metrics, project URLs, screenshots or email addresses. If information is missing, leave the
   field empty and render an honest empty state.
2. **Do not push, publish, change DNS or change repository settings** unless the user
   explicitly asks for it in the current turn. The deploy workflow runs automatically on pushes to
   `main`, with a manual fallback in Actions.
3. **The verified GitHub account is `silasnetwin`** (`https://github.com/silasnetwin`). Do not add
   `github.com/silas9k`; that profile does not resolve. `silas9k` is only a personal handle.
4. `site.email` is intentionally `''`. The contact section shows “Coming soon”. Do not invent an
   address.
5. Project `links` are intentionally empty. Add a link only when a real, working URL exists.
6. Keep VAULT marked as **Concept** unless the user says it shipped.

## Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run check      # lint + typecheck + build
```

Run at least `npm run lint`, `npm run typecheck` and `npm run build` before reporting work done.
`npm run build` writes `dist/`, which is ignored by git.

## Where things live

- `src/data/site.ts` — identity, URL, GitHub, email, availability, nav, disciplines.
- `src/data/projects.ts` — project list, status, stack, artwork config, links, bento layout.
- `src/data/skills.ts` — skill groups.
- `src/components/sections/` — page sections. `Hero`, `About`, `Projects`, `Skills`, `Contact`.
- `src/components/ui/` — shared presentational pieces (`Button`, `ProjectCard`, `SectionHeader`,
  `HeroPanel`, `Reveal`, `DisciplineMarquee`, …).
- `src/styles/theme.css` — the only place design tokens live.
- `index.html` — title, meta, Open Graph, JSON-LD, manifest and icon links.
- `public/` — copied verbatim into `dist/`: `CNAME`, `404.html`, `robots.txt`, `sitemap.xml`,
  `site.webmanifest`, `og.png`, icons.
- `docs/DEPLOYMENT.md` — GitHub Pages and Cloudflare runbook.
- `scripts/generate-icons.mjs` — regenerates favicons from `public/favicon.svg`.
- `scripts/og-template.html` — source layout for `public/og.png` (1200×630). Screenshot it at that
  viewport if the artwork changes.

## Design system rules

- Use tokens from `src/styles/theme.css`: paper `#f5f1e9`, ink `#16130e`, line `#dcd4c6`, lime
  `#d7f24f`, night `#14120e`, plus the pastel art tones (`sand`, `sage`, `sky`, `clay`).
- Typography: Instrument Sans for display/body, JetBrains Mono for labels and metadata only. Use
  the `.display`, `.h2`, `.h3`, `.lede`, `.body-copy`, `.label` utilities rather than new sizes.
- Composition is editorial: hairline rules, generous space, asymmetric 12-column grids, rounded
  panels, one accent colour. Avoid gradients, drop shadows, glassmorphism and extra accent colours.
- Motion is restrained: reveals and the marquee. Always respect `prefers-reduced-motion`; the app
  already wraps everything in `MotionConfig reducedMotion="user"`.
- Keep the single lime accent scarce. Pastels belong to project artwork only.

## Implementation notes / pitfalls

- The mobile menu must stay **outside** the `<header>`. The header uses `backdrop-filter` when
  scrolled, which becomes the containing block for `position: fixed` children and collapses the
  menu to zero height. This was a real bug; keep the panel as a sibling of `<header>`.
- Project card headers use `flex-wrap` so the status pill can drop to a second line on narrow
  cards. Do not restore `truncate`; truncated kinds looked broken.
- `useActiveSection` starts with `''` so no nav item is active at the top of the page.
- Section spacing comes from top padding only (`pt-24 sm:pt-28 lg:pt-32`). Do not add matching
  bottom padding; it doubles the gap between sections.
- The hero “Now” card overlaps the index panel with a small negative margin. Keep the overlap
  within the panel padding so the “Build / ship / learn” row stays visible.
- The site is a single page with anchors, not a router. `#top`, `#about`, `#work`, `#skills`,
  `#contact` are the public anchors.
- `404.html` is a standalone static file with inline CSS. Keep it self-contained.

## Accessibility expectations

- Skip link, focus-visible rings, semantic landmarks and labelled sections are already in place.
  Preserve them.
- The mobile menu traps focus, closes on Escape and restores focus. Test it if you touch
  `Header.tsx`.
- Decorative artwork is `aria-hidden`; meaningful images need alt text.

## Checking UI changes

- Check at 1440px desktop and 390px mobile.
- Check the 404 at both widths (`/404.html` in dev).
- Check the mobile menu open state: it should fill the viewport below the 64px header.
- Check with `prefers-reduced-motion: reduce`: marquee stops and content remains visible.
- Watch the console for errors. A Motion warning about reduced motion in dev is expected.

## Deployment rules

- Workflow: `.github/workflows/deploy.yml`, runs on pushes to `main` and via `workflow_dispatch`.
- Do not change Cloudflare DNS or repository settings yourself without explicit approval.
- `public/CNAME` must stay `portfolio.silasnet.win` while that domain is the target.
- If the site is ever served from a project subpath, build with `VITE_BASE_PATH=/portfolio/` and
  adjust `CNAME`, canonical, OG and sitemap URLs accordingly.
