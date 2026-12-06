export type ProjectStatus = 'in-development' | 'active' | 'concept' | 'paused'

export interface ProjectLink {
  label: string
  href: string
  external?: boolean
}

export interface ProjectVisual {
  src: string
  alt: string
  width?: number
  height?: number
}

export interface ProductSection {
  id: string
  eyebrow: string
  title: string
  description: string
  bullets?: string[]
  visual?: ProjectVisual
}

export interface Project {
  slug: string
  name: string
  category: string
  status: ProjectStatus
  statusLabel: string
  tagline: string
  summary: string
  featured: boolean
  published: boolean
  tech: string[]
  links: ProjectLink[]
  cardVisual?: ProjectVisual
  productPage?: {
    path: string
    eyebrow: string
    headline: string
    intro: string
    primaryCta?: ProjectLink
    secondaryCta?: ProjectLink
    heroVisual: ProjectVisual
    highlights: { title: string; description: string }[]
    sections: ProductSection[]
    facts: { label: string; value: string }[]
    privacyNote: string
    closingTitle: string
    closingText: string
  }
}

export const projects: Project[] = [
  {
    slug: 'sonabar',
    name: 'SonaBar',
    category: 'Windows App',
    status: 'in-development',
    statusLabel: 'In Entwicklung',
    tagline: 'Private, lokale Diktierung für Windows.',
    summary:
      'SonaBar verwandelt Sprache lokal in Text. Eine native Windows-App, gebaut für ruhige, private Diktierung.',
    featured: true,
    published: true,
    tech: ['C#', 'WPF', '.NET', 'Windows'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/SonaBar',
        external: true,
      },
    ],
    cardVisual: {
      src: '/images/sonabar/home-light.png',
      alt: 'SonaBar Desktop-App',
      width: 1200,
      height: 750,
    },
    productPage: {
      path: '/sonabar/',
      eyebrow: 'Windows App',
      headline: 'Deine Stimme. Lokal als Text.',
      intro:
        'SonaBar ist eine private Diktier-App für Windows. Spracherkennung läuft nach der Modell-Einrichtung lokal auf deinem Gerät.',
      primaryCta: {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/SonaBar',
        external: true,
      },
      secondaryCta: {
        label: 'Zur Startseite',
        href: '/',
      },
      heroVisual: {
        src: '/images/sonabar/home-light.png',
        alt: 'SonaBar auf Windows',
        width: 1200,
        height: 750,
      },
      highlights: [
        {
          title: 'Lokal',
          description: 'Spracherkennung läuft nach dem Modell-Setup lokal auf deinem PC.',
        },
        {
          title: 'Nativ',
          description: 'Gebaut als native Windows-App mit C# und WPF.',
        },
        {
          title: 'Privat',
          description: 'Kein Konto, kein Cloud-Speech-Fallback als Voraussetzung.',
        },
      ],
      sections: [
        {
          id: 'diktat',
          eyebrow: 'Diktat',
          title: 'Sprechen. Einfügen. Weiterarbeiten.',
          description:
            'Shortcut drücken, sprechen, Text im aktiven Feld einfügen. SonaBar bleibt dabei kompakt und im Hintergrund.',
          visual: {
            src: '/images/sonabar/home-dark.png',
            alt: 'SonaBar Diktat-Ansicht im dunklen Theme',
            width: 1200,
            height: 750,
          },
        },
        {
          id: 'workspace',
          eyebrow: 'Workspace',
          title: 'Mehr als nur ein Diktierfenster.',
          description:
            'History, Insights, Dictionary und Einstellungen leben in einem ruhigen nativen Workspace.',
          visual: {
            src: '/images/sonabar/insights-light.png',
            alt: 'SonaBar Insights',
            width: 1200,
            height: 750,
          },
        },
        {
          id: 'notetaker',
          eyebrow: 'Notetaker',
          title: 'Aufnahmen, wenn du sie brauchst.',
          description:
            'Notetaker-Sessions werden explizit gestartet. Notizen bleiben lokal, bearbeitbar und durchsuchbar.',
          visual: {
            src: '/images/sonabar/notetaker-light.png',
            alt: 'SonaBar Notetaker',
            width: 1200,
            height: 750,
          },
        },
        {
          id: 'privatsphaere',
          eyebrow: 'Privatsphäre',
          title: 'Optional bleibt optional.',
          description:
            'Kernfunktionen sind lokal ausgelegt. Optionale Integrationen sind getrennt und nur aktiv, wenn du sie bewusst nutzt.',
          visual: {
            src: '/images/sonabar/settings-connectors-light.png',
            alt: 'SonaBar Einstellungen',
            width: 1200,
            height: 750,
          },
        },
      ],
      facts: [
        { label: 'Plattform', value: 'Windows' },
        { label: 'Technik', value: 'C# / WPF / .NET' },
        { label: 'Speech', value: 'Lokal nach Modell-Setup' },
        { label: 'Engines', value: 'Parakeet, whisper.cpp' },
        { label: 'Status', value: 'In Entwicklung' },
      ],
      privacyNote:
        'Kernfunktionen laufen lokal. Optionale Features können externe Dienste nur bei bewusster Konfiguration oder Nutzung kontaktieren.',
      closingTitle: 'Private Diktierung, gut gemacht.',
      closingText:
        'SonaBar ist mein aktuelles Fokusprojekt — eine native Windows-App für ruhige, lokale Spracheingabe.',
    },
  },
  {
    slug: 'crispshot',
    name: 'CrispShot',
    category: 'Windows Utility',
    status: 'active',
    statusLabel: 'v1.0.0',
    tagline: 'Your screenshot workflow, reimagined.',
    summary:
      'An ultra-fast, lightweight Windows screenshot and annotation tool with offline OCR, built in C# and .NET 10.',
    featured: true,
    published: true,
    tech: ['C#', '.NET 10', 'Windows Forms', 'Win32 API', 'WinRT', 'Windows.Media.Ocr', 'JSON'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/CrispShot',
        external: true,
      },
      {
        label: 'Download',
        href: 'https://github.com/silasnetwin/CrispShot/releases/download/v1.0.0/CrispShot.exe',
        external: true,
      },
    ],
    cardVisual: {
      src: '/images/crispshot/logo.png',
      alt: 'CrispShot App-Icon',
      width: 1024,
      height: 1024,
    },
    productPage: {
      path: '/crispshot/',
      eyebrow: 'Windows Utility',
      headline: 'Your screenshot workflow, reimagined.',
      intro:
        'CrispShot ist ein schnelles, leichtgewichtiges Screenshot- und Annotation-Tool für Windows. Erfassen, markieren, OCR auslesen — ohne Cloud-Zwang.',
      primaryCta: {
        label: 'Download',
        href: 'https://github.com/silasnetwin/CrispShot/releases/download/v1.0.0/CrispShot.exe',
        external: true,
      },
      secondaryCta: {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/CrispShot',
        external: true,
      },
      heroVisual: {
        src: '/images/crispshot/logo.png',
        alt: 'CrispShot Logo',
        width: 1024,
        height: 1024,
      },
      highlights: [
        {
          title: 'Schnell',
          description: 'Globaler Hotkey, sofortige Auswahl und ein direkter Workflow zurück in die Zwischenablage.',
        },
        {
          title: 'Leicht',
          description: 'Native Windows-App mit minimalem Idle-Speicherbedarf (ca. 15–25 MB laut Entwicklungs-Messungen).',
        },
        {
          title: 'Offline',
          description: 'OCR läuft lokal über Windows.Media.Ocr — ohne Cloud-Service.',
        },
      ],
      sections: [
        {
          id: 'capture',
          eyebrow: 'Capture',
          title: 'Präzise auswählen. Sofort erfassen.',
          description:
            'Rechteck-Auswahl mit acht Resize-Handles, Freiform-Auswahl mit transparentem PNG-Export, Fensterauswahl mit korrekten Grenzen und Vollbild-Capture — auch auf mehreren Monitoren.',
          bullets: [
            'Bereich, Fenster oder Vollbild erfassen',
            'Freiform-Auswahl mit transparentem PNG-Export',
            'Mehrere Monitore und gemischte DPI-Setups',
          ],
        },
        {
          id: 'editor',
          eyebrow: 'Editor',
          title: 'Markieren, ohne umzuschalten.',
          description:
            'Freihand-Stift, Pfeile, Rechtecke, Pixelate für sensible Stellen und editierbare Text-Annotationen. Vier Farben, drei Strichstärken und Undo halten den Editor kompakt.',
          bullets: ['Stift, Pfeil, Rechteck, Pixelate, Text', 'Vier Farben und drei Strichstärken', 'Undo für schnelle Korrekturen'],
        },
        {
          id: 'ocr',
          eyebrow: 'OCR',
          title: 'Text erkennen. Lokal.',
          description:
            'CrispShot nutzt Windows.Media.Ocr, um Text lokal zu erkennen und direkt in die Zwischenablage zu kopieren. Kein Cloud-Dienst nötig.',
          bullets: ['Offline-Texterkennung über Windows.Media.Ocr', 'Ergebnis direkt in der Zwischenablage'],
        },
        {
          id: 'workflow',
          eyebrow: 'Workflow',
          title: 'Im Tray bereit, wenn du es bist.',
          description:
            'Win + Shift + S, Instant-QuickCopy, Enter zum Kopieren, Strg + S zum Speichern als PNG. Konfigurierbarer Speicherordner, optionaler Windows-Start und Tray-Integration.',
          bullets: ['Globaler Hotkey Win + Shift + S', 'Schnellkopie oder Speichern als PNG', 'Tray-Integration und optionaler Autostart'],
        },
      ],
      facts: [
        { label: 'Plattform', value: 'Windows' },
        { label: 'Technik', value: 'C# / .NET 10 / Windows Forms' },
        { label: 'APIs', value: 'Win32 API, WinRT, Windows.Media.Ocr' },
        { label: 'Lizenz', value: 'MIT' },
        { label: 'Version', value: 'v1.0.0' },
      ],
      privacyNote:
        'OCR und Screenshot-Verarbeitung laufen lokal auf deinem Windows-Gerät. CrispShot benötigt dafür keinen Cloud-Dienst.',
      closingTitle: 'Capture. Annotate. Done.',
      closingText:
        'CrispShot ist ein kleines, natives Windows-Tool für den Screenshot-Workflow — schnell, direkt und lokal.',
    },
  },
  // Intern unterstützte Projekte, öffentlich aktuell nicht angezeigt.
  {
    slug: 'clover-valley',
    name: 'CLOVER VALLEY',
    category: 'Roblox Game',
    status: 'in-development',
    statusLabel: 'In Entwicklung',
    tagline: 'Ein Farming-Game-Projekt.',
    summary: 'Roblox-Farming-Projekt in Entwicklung.',
    featured: false,
    published: false,
    tech: ['Roblox Studio', 'Luau'],
    links: [],
  },
  {
    slug: 'freebuildpractice',
    name: 'FREEBUILDPRACTICE',
    category: 'UEFN Island',
    status: 'in-development',
    statusLabel: 'In Entwicklung',
    tagline: 'UEFN Practice Island.',
    summary: 'UEFN Practice Island in Entwicklung.',
    featured: false,
    published: false,
    tech: ['UEFN', 'Verse'],
    links: [],
  },
  {
    slug: 'homelab',
    name: 'Homelab',
    category: 'Infrastructure',
    status: 'active',
    statusLabel: 'Laufend',
    tagline: 'Self-hosted Infrastruktur.',
    summary: 'Self-hosted Infrastruktur und Experimente.',
    featured: false,
    published: false,
    tech: ['Linux', 'Proxmox', 'Docker'],
    links: [],
  },
  {
    slug: 'vault',
    name: 'VAULT',
    category: 'Konzept',
    status: 'concept',
    statusLabel: 'Konzept',
    tagline: 'Digitale Bibliothek.',
    summary: 'Konzept für eine persönliche digitale Bibliothek.',
    featured: false,
    published: false,
    tech: ['TypeScript', 'React'],
    links: [],
  },
]

export const publishedProjects = projects.filter((p) => p.published)
export const featuredProject = publishedProjects.find((p) => p.featured) ?? publishedProjects[0]
