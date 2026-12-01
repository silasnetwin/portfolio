# Silas — Portfolio

Personal portfolio for **Silas (silas9k)**, a developer and digital creator working across web,
software, games and self-hosted infrastructure.

The production target is **https://portfolio.silasnet.win**, served as a static site from GitHub
Pages. Pushes to `main` build and deploy automatically through GitHub Actions.

---

## What is here

- **Hero** — name, positioning, primary actions, a compact “what I work on” index and a status card
  for what is currently being built.
- **About** — a short, honest introduction and three working principles.
- **Selected work** — five projects in an asymmetric bento grid: SonaBar, CLOVER VALLEY,
  FREEBUILDPRACTICE, Homelab and VAULT. Status labels reflect the real state of each project.
- **Skills** — three groups (Development, Technologies, Platforms) presented as a toolkit, not a
  proficiency scoreboard.
- **Contact** — GitHub, an intentionally reserved email slot, and the site address.
- **Footer** — wordmark, GitHub, back to top.
- Custom **404**, favicon set, web manifest, `robots.txt`, `sitemap.xml` and Open Graph artwork.

## Stack

| Concern    | Choice                                                       |
| ---------- | ------------------------------------------------------------ |
| Framework  | React 19 + TypeScript                                        |
| Build      | Vite 8 (`tsc -b` before the bundle)                          |
| Styling    | Tailwind CSS 4 with design tokens in `src/styles/theme.css`  |
| Motion     | Motion (Framer Motion) with `reducedMotion="user"`           |
| Icons      | Lucide React                                                 |
| Typography | Instrument Sans + JetBrains Mono, self-hosted via Fontsource |
| Deployment | GitHub Pages, static `dist/` output                          |

No backend, database or runtime environment variables are required. There are no secrets in the
project; do not add API keys to `VITE_*` variables because Vite inlines them into the public bundle.

## Requirements

- Node.js **20.19+** (22 LTS recommended)
- npm 10+

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command             | What it does                                      |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server                         |
| `npm run build`     | Type-check and build the static site into `dist/` |
| `npm run preview`   | Preview the production build locally              |
| `npm run lint`      | Run ESLint                                        |
| `npm run lint:fix`  | Run ESLint with automatic fixes                   |
| `npm run typecheck` | Run `tsc -b` without emitting                     |
| `npm run format`    | Format with Prettier                              |
| `npm run check`     | Lint, type-check and build                        |
| `npm run icons`     | Regenerate favicons and touch icons from the SVG  |

## Project structure

```text
.
├─ .github/workflows/deploy.yml   # manual GitHub Pages deploy
├─ docs/DEPLOYMENT.md             # Pages + Cloudflare DNS runbook
├─ public/                        # static files copied as-is (CNAME, 404, og.png, icons)
├─ scripts/
│  ├─ generate-icons.mjs          # sharp-based favicon generation
│  └─ og-template.html            # source artwork for public/og.png
├─ src/
│  ├─ components/
│  │  ├─ layout/                  # Header, Footer
│  │  ├─ sections/                # Hero, About, Projects, Skills, Contact
│  │  └─ ui/                      # buttons, cards, header panel, reveal, marquee…
│  ├─ data/                       # site.ts, projects.ts, skills.ts — edit content here
│  ├─ hooks/                      # active section, scroll state, body scroll lock
│  ├─ lib/                        # class names, motion easing
│  ├─ styles/theme.css            # tokens, type scale, base and component utilities
│  ├─ App.tsx
│  └─ main.tsx
├─ index.html                     # SEO, Open Graph, JSON-LD
├─ vite.config.ts
└─ tsconfig*.json
```

## Editing content

All copy and links live in three files. No component changes are needed for routine edits.

- `src/data/site.ts` — name, role, site URL, GitHub, email, availability, navigation, disciplines.
- `src/data/projects.ts` — the five projects, their status, stack, artwork and links.
- `src/data/skills.ts` — skill groups and items.

### Content rules

This site is deliberately factual. Do not add employment history, clients, revenue, awards,
testimonials, metrics, project URLs, screenshots or an email address unless they are real and
verified.

- The GitHub profile is **https://github.com/silasnetwin**. The old `silas9k` profile URL does not
  resolve; `silas9k` is kept only as the personal handle and wordmark.
- `site.email` is empty on purpose. The contact section renders a neutral “Coming soon” state until
  a real address is added.
- Project `links` arrays are empty because no public project URLs exist yet.
- VAULT is labelled **Concept**; its stack is the intended stack, not a shipped implementation.

## Design system

The visual language is editorial, warm and restrained, referencing Meta’s Astryx design system.

- Warm paper `#f5f1e9`, near-black ink `#16130e`, one acid-lime accent `#d7f24f`.
- Instrument Sans for display and body; JetBrains Mono for labels, indexes and metadata.
- Oversized display type, hairline rules, generous negative space, rounded 28–32px panels.
- Pastel project artwork is generated with CSS/SVG, not stock imagery.
- Motion is limited to entrance reveals and a discipline marquee; both collapse under
  `prefers-reduced-motion`.

Tokens are defined once in `src/styles/theme.css` (`@theme`). Use the token names (`paper`, `ink`,
`line`, `lime`, `night`, etc.) instead of raw hex values in components.

## Accessibility

- Skip link to `#main-content`.
- Visible `:focus-visible` styles, including on dark panels.
- Semantic landmarks, one `h1`, labelled sections and navigation.
- Mobile menu traps focus, closes on Escape, restores focus and locks body scroll.
- Reduced motion honoured in CSS and through `MotionConfig reducedMotion="user"`.
- Colour contrast is checked for body copy, labels and the lime accent.

## Performance

- Self-hosted variable fonts, no third-party requests at runtime.
- Static HTML/CSS/JS output; no image-heavy hero.
- Production build is roughly 403 kB JS (128 kB gzip) and 37 kB CSS (10 kB gzip).

## Deployment

Deployment runs automatically on pushes to `main`. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
for the full runbook, including GitHub Pages settings and Cloudflare DNS.

Short version:

1. Push to `main` on `silasnetwin/portfolio`.
2. GitHub Actions lints, type-checks, builds and deploys `dist/`.
3. The workflow can also be run manually from **Actions → Deploy to GitHub Pages**.
4. `public/CNAME` sets the custom domain to `portfolio.silasnet.win`.

DNS is managed by Cloudflare. The record is a `CNAME` named `portfolio` pointing at
`silasnetwin.github.io`. Keep it **DNS only** (grey cloud) until GitHub issues the Pages
certificate, then optionally proxy it with SSL/TLS set to **Full (strict)**.

## Notes

- The site has no analytics, cookies or tracking.
- The `dist/` folder and local screenshots are ignored by git.
- This repository is personal work; no licence is granted for reuse of the identity, copy or
  project artwork.
