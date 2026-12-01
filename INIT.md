# INIT — Project initialization record

This file captures the brief, decisions and state of the initial build. It is a record, not a
living spec; update `README.md` for how the project works today.

## Brief

Build a complete, premium personal portfolio for Silas (silasnetwin), deployable as a static site to
GitHub Pages at `portfolio.silasnet.win`.

Required sections:

1. Hero — Silas, headline, intro, “Explore projects”, GitHub.
2. About.
3. Projects — SonaBar, CLOVER VALLEY, FREEBUILDPRACTICE, Homelab, VAULT.
4. Skills.
5. Contact.
6. Minimal footer.

Required engineering:

- Vite, React, TypeScript, Tailwind CSS, Lucide, Motion.
- Static output, SEO and Open Graph, favicon, custom 404.
- Accessible navigation, reduced-motion support, Lighthouse-friendly performance.
- Editable data files, README, AGENTS, INIT, `.gitignore`, package and tooling config,
  GitHub Actions workflow, `CNAME`, DNS documentation.
- No committing, pushing, publishing, DNS changes or deployment without approval.

Content constraints:

- No fabricated employment, clients, revenue, awards, statistics, features, URLs or email.
- Project statuses must be honest.

## Reference

Confirmed reference: **[Meta Astryx](https://github.com/meta/astryx)** and its live site
`https://astryx.atmeta.com`. The reference was analysed for composition and interaction, not copied
asset-for-asset.

Adopted principles:

- Warm paper canvas, near-black ink, one acid-lime accent.
- Instrument Sans display/body with JetBrains Mono labels.
- Editorial oversized headings, hairline rules, spacious 12-column grids.
- Rounded 28–32px panels; black pill CTAs.
- Asymmetric bento project grid with generated pastel artwork.
- Restrained entrance reveals and a full-bleed discipline marquee.
- Quiet, factual voice; no hype metrics or logo walls.

## Decisions

| Decision       | Choice                                      | Reason                                                  |
| -------------- | ------------------------------------------- | ------------------------------------------------------- |
| Framework      | React + Vite                                | Static output, fast build, no server needed             |
| Styling        | Tailwind 4 + `@theme` tokens                | One source of truth for colour, type and radii          |
| Motion         | Motion, `reducedMotion="user"`              | Simple reveals that respect OS settings                 |
| Fonts          | Fontsource variable fonts                   | Self-hosted, no third-party requests                    |
| GitHub account | `silasnetwin`                               | `silas9k` profile URL 404s; `silasnetwin` owns the repo |
| Email          | Empty                                       | No real address exists; contact shows “Coming soon”     |
| Project links  | Empty                                       | No public project URLs yet                              |
| Deploy trigger | Manual `workflow_dispatch`                  | User asked not to deploy automatically                  |
| Domain         | `portfolio.silasnet.win` via `public/CNAME` | Requested target; Cloudflare-managed DNS                |
| VAULT status   | Concept                                     | Only a concept exists                                   |

## Content inventory

- **SonaBar** — Windows desktop companion, in development. C#, .NET, Windows.
- **CLOVER VALLEY** — Roblox farming game, in development. Roblox Studio, Luau, game design.
- **FREEBUILDPRACTICE** — Fortnite UEFN practice island, in development. UEFN, Verse, level design.
- **Homelab** — self-hosted infrastructure, ongoing. Linux, Proxmox, Docker.
- **VAULT** — digital library concept. Intended stack: TypeScript, React, Supabase.

Skills are grouped as Development (TypeScript, JavaScript, C#, Python, HTML, CSS), Technologies
(Next.js, React, Tailwind CSS, Supabase, Git, Docker) and Platforms (UEFN, Roblox Studio, Linux,
Proxmox, self-hosting, AI-assisted development, UI/UX design).

## Verification at initialization

- `npm run lint` — pass.
- `npm run typecheck` — pass.
- `npm run build` — pass. Output: ~403 kB JS (128 kB gzip), ~37 kB CSS (10 kB gzip).
- Responsive review at 1440px and 390px for hero, about, work, skills, contact, footer and 404.
- Mobile menu, skip link, focus states, reduced motion and console checked.
- `public/og.png` generated at 1200×630 from `scripts/og-template.html`.
- The repository can be committed, pushed and deployed to GitHub Pages when explicitly requested.

## Open items

- **Email** — add a real address to `site.email`; the contact section switches automatically.
- **Project URLs** — add to each project's `links` array only when public links exist.
- **Domain/DNS** — apply the Cloudflare `CNAME portfolio → silasnetwin.github.io` record and enable
  GitHub Pages; see `docs/DEPLOYMENT.md`.
- **Analytics** — none, by choice. Add only with the owner's consent.
- **Project imagery** — currently generated CSS/SVG artwork; replace only with real captures.
