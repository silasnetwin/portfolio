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
