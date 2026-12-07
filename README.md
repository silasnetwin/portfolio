# silasnetwin Portfolio

Persönliches Portfolio von **Silas (silasnetwin)** — eine minimalistische, statische Website mit Fokus auf [SonaBar](https://silasnet.win/sonabar/).

**Live:** [silasnet.win](https://silasnet.win/)

> Fork von [silasnetwin/portfolio](https://github.com/silasnetwin/portfolio).

## Überblick

- **Homepage** mit zentriertem Hero, Projekt-Featured-Card, kurzem About-Bereich und minimalem Footer.
- **Produktseiten** für veröffentlichte Projekte (z. B. `/sonabar/`, `/crispshot/`, `/crispdock/`, `/crisprun/`) mit Screenshots, Feature-Sektionen, Fakten und Privacy-Hinweis.
- **Light/Dark Mode** mit Theme-Toggle, `localStorage`-Persistenz, `prefers-color-scheme`-Fallback und FOUC-Vermeidung.
- **Statisches MPA-Setup** für GitHub Pages: separate HTML-Einstiege für `/` und die Projektseiten.
- **SEO-Basis**: Seitentitel, Meta-Descriptions, Open Graph, Twitter Cards, Canonical URLs, JSON-LD, Sitemap, robots.txt, 404, Manifest, Favicons.

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion](https://motion.dev/)
- [Lucide React](https://lucide.dev/)
- [Outfit](https://fontsource.org/fonts/outfit) via Fontsource

## Projektstruktur

```text
.
├── public/                 # Statische Assets (CNAME, Icons, OG, Sitemap, 404, Bilder)
│   └── images/sonabar/     # Echte SonaBar-Screenshots
├── scripts/                # Hilfsskripte (Icon-Generierung, OG-Vorlagen)
├── sonabar/
│   └── index.html          # HTML-Einstieg für /sonabar/
├── src/
│   ├── components/
│   │   ├── home/           # Homepage-Sektionen
│   │   ├── layout/         # Header, Footer
│   │   └── ui/             # Logo, ThemeToggle, Reveal
│   ├── data/               # Zentrale Inhaltsdaten (site, projects)
│   ├── entries/            # Vite/React-Einstiege pro Seite
│   ├── lib/                # Kleine Utilities (cn, motion)
│   ├── pages/              # Seiten-Kompositionen
│   └── styles/             # Design-Tokens und globale Styles
├── docs/                   # Deployment-Hinweise
├── index.html              # HTML-Einstieg für /
└── vite.config.ts          # Vite/MPA-Konfiguration
```

## Voraussetzungen

- **Node.js** `>= 20.19.0`
- **npm**

## Installation

```bash
npm install
```

## Lokale Entwicklung

```bash
npm run dev
```

Vite startet den lokalen Dev-Server. Die SonaBar-Seite ist unter `/sonabar/` erreichbar.

## Scripts

| Command | Beschreibung |
|---|---|
| `npm run dev` | Lokaler Entwicklungsserver |
| `npm run build` | TypeScript-Build + Vite Production Build |
| `npm run preview` | Lokale Preview des Production Builds |
| `npm run lint` | ESLint über das Repository |
| `npm run lint:fix` | ESLint mit automatischen Fixes |
| `npm run typecheck` | TypeScript-Prüfung (`tsc -b`) |
| `npm run format` | Prettier schreibt Formatierung |
| `npm run format:check` | Prettier prüft Formatierung |
| `npm run check` | `lint` + `typecheck` + `build` |
| `npm run icons` | PNG-Icons aus `scripts/generate-icons.mjs` erzeugen |

## Qualität prüfen

Vor Änderungen/Release lokal prüfen:

```bash
npm run lint
npm run typecheck
npm run build
```

## Deployment (GitHub Pages)

Das Repository ist für GitHub Pages als statische Seite ausgelegt.

- Der Production-Build landet in `dist/`.
- Die Website wird über GitHub Actions deployt (Workflow im Repository).
- `public/CNAME` enthält die Custom Domain `silasnet.win`.
- Für GitHub-Pages-Projektpfade kann `VITE_BASE_PATH` gesetzt werden:

```bash
VITE_BASE_PATH=/portfolio/ npm run build
```

Wenn die Website unter einem Projekt-Subpath statt der Custom Domain ausgeliefert wird, müssen CNAME/canonical/OG/sitemap-URLs entsprechend angepasst werden.

Weitere Hinweise: [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

## Inhalte anpassen

Zentrale Inhalte liegen in `src/data/`:

- `src/data/site.ts` — Name, Handle, URL, Beschreibung, Navigation, GitHub-Link.
- `src/data/projects.ts` — Projekte; öffentlich wird aktuell nur SonaBar angezeigt (`published: true`, `featured: true`). Weitere Projekte können intern als `published: false` gepflegt werden.

Wichtige Regeln:

- Keine erfundenen Inhalte, Links, Statistiken oder Referenzen hinzufügen.
- `site.email` ist bewusst leer, solange keine echte Kontaktadresse vorhanden ist.
- SonaBar-Screenshots liegen in `public/images/sonabar/` und sollten echte Produktbilder bleiben.

## Dark Mode

Der Theme-Toggle sitzt in der Navigation. Ohne gespeicherte Auswahl folgt die Seite `prefers-color-scheme`; eine manuelle Auswahl wird in `localStorage` (`theme`) gespeichert. Ein frühes Inline-Script in den HTML-Einstiegen setzt das Theme vor dem Rendern, um einen FOUC zu vermeiden.

## Hinweise

- Das Projekt hat derzeit **keine `LICENSE`-Datei**. Ohne explizite Lizenz gilt standardmäßig kein offenes Nutzungsrecht.
- `dist/`, `shots/` und lokale Tool-Artefakte sind durch `.gitignore` ausgeschlossen.
