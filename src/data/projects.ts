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

export interface ProjectBrand {
  iconSrc: string
  iconAlt: string
  wordmark?: string
  /** The canonical product page URL opened by "Open New Tab" in the project menu. */
  productUrl: string
  /** Optional SonaBar-style brand assets. */
  wordmarkSvgSrc?: string
  brandKitHref?: string
  githubUrl?: string
  downloadUrl?: string
  releaseUrl?: string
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
  brand?: ProjectBrand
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
    brand: {
      iconSrc: '/images/sonabar/brand/mascot-icon.png',
      iconAlt: 'SonaBar',
      wordmark: 'SonaBar',
      productUrl: 'https://silasnet.win/sonabar/',
      wordmarkSvgSrc: '/images/sonabar/brand/sonabar-wordmark.svg',
      brandKitHref: '/sonabar/brand/',
      githubUrl: 'https://github.com/silasnetwin/SonaBar',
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
    slug: 'deckflow',
    name: 'DeckFlow',
    category: 'Web App / Control Deck',
    status: 'active',
    statusLabel: 'v1.1.0',
    tagline: 'Dein lokales Control-Deck. Offen anpassbar.',
    summary:
      'Lokales, extrem anpassbares Control-Deck für PC, Webhooks, Makros und Live-Widgets – inklusive Custom-CSS-Theme-Engine und optionalem ESP32-Touchscreen-Support.',
    featured: true,
    published: true,
    tech: ['Open Source', 'Next.js', 'Custom CSS', 'ESP32 Ready', 'TypeScript'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/deckflow',
        external: true,
      },
      {
        label: 'Release v1.1.0',
        href: 'https://github.com/silasnetwin/deckflow/releases/tag/v1.1.0',
        external: true,
      },
    ],
    cardVisual: {
      src: '/images/deckflow/deckflow-preview.png',
      alt: 'DeckFlow Control Deck UI',
      width: 1400,
      height: 900,
    },
    brand: {
      iconSrc: '/deckflow-logo.svg',
      iconAlt: 'DeckFlow',
      wordmark: 'DeckFlow',
      productUrl: 'https://github.com/silasnetwin/deckflow',
      githubUrl: 'https://github.com/silasnetwin/deckflow',
      releaseUrl: 'https://github.com/silasnetwin/deckflow/releases/tag/v1.1.0',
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
        label: 'Download für Windows',
        href: 'https://github.com/silasnetwin/CrispShot/releases/download/v1.0.0/CrispShot.exe',
        external: true,
      },
    ],
    cardVisual: {
      src: '/images/crispshot/screenshots/crispshot-editor.png',
      alt: 'CrispShot Editor-Overlay mit Auswahl und Werkzeugleiste',
      width: 1400,
      height: 820,
    },
    brand: {
      iconSrc: '/images/crispshot/logo.png',
      iconAlt: 'CrispShot',
      wordmark: 'CrispShot',
      productUrl: 'https://silasnet.win/crispshot/',
      githubUrl: 'https://github.com/silasnetwin/CrispShot',
      downloadUrl: 'https://github.com/silasnetwin/CrispShot/releases/download/v1.0.0/CrispShot.exe',
      releaseUrl: 'https://github.com/silasnetwin/CrispShot/releases/tag/v1.0.0',
    },
    productPage: {
      path: '/crispshot/',
      eyebrow: 'Windows Utility',
      headline: 'Screenshots. Refined.',
      intro:
        'CrispShot ist ein schnelles, leichtgewichtiges Screenshot- und Annotation-Tool für Windows. Erfassen, markieren, OCR auslesen — ohne Cloud-Zwang.',
      primaryCta: {
        label: 'Download für Windows',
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
        { label: 'Plattform', value: 'Windows 10/11' },
        { label: 'Version', value: 'v1.0.0' },
        { label: 'Lizenz', value: 'MIT' },
        { label: 'Technik', value: 'C# / .NET 10 / Windows Forms' },
        { label: 'APIs', value: 'Win32 API, WinRT, Windows.Media.Ocr' },
        { label: 'Verteilung', value: 'Windows Executable (.exe)' },
      ],
      privacyNote:
        'OCR und Screenshot-Verarbeitung laufen lokal auf deinem Windows-Gerät. CrispShot benötigt dafür keinen Cloud-Dienst.',
      closingTitle: 'Capture. Annotate. Done.',
      closingText:
        'CrispShot ist ein kleines, natives Windows-Tool für den Screenshot-Workflow - schnell, direkt und lokal.',
    },
  },
  {
    slug: 'crispcalc',
    name: 'CrispCalc',
    category: 'Windows Utility',
    status: 'active',
    statusLabel: 'v1.0.0',
    tagline: 'Rechnen. Ohne Ballast.',
    summary:
      'Ein extrem leichtgewichtiger, nativer Windows-11-Taschenrechner in C# / .NET 8 - mit decimal-Engine, Programmierer-Modus, Graphen und 8 Umrechnern.',
    featured: true,
    published: true,
    tech: ['C#', '.NET 8', 'WPF', 'Win32 API', 'DWM'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/CrispCalc',
        external: true,
      },
      {
        label: 'Download für Windows',
        href: 'https://github.com/silasnetwin/CrispCalc/releases/download/v1.0.0/CrispCalc-v1.0.0-win-x64-framework-dependent.exe',
        external: true,
      },
    ],
    cardVisual: {
      src: '/images/crispcalc/screenshots/standard.png',
      alt: 'CrispCalc Standardmodus',
      width: 380,
      height: 600,
    },
    brand: {
      iconSrc: '/images/crispcalc/logo.png',
      iconAlt: 'CrispCalc',
      wordmark: 'CrispCalc',
      productUrl: 'https://silasnet.win/crispcalc/',
      githubUrl: 'https://github.com/silasnetwin/CrispCalc',
      downloadUrl: 'https://github.com/silasnetwin/CrispCalc/releases/download/v1.0.0/CrispCalc-v1.0.0-win-x64-framework-dependent.exe',
      releaseUrl: 'https://github.com/silasnetwin/CrispCalc/releases/tag/v1.0.0',
    },
    productPage: {
      path: '/crispcalc/',
      eyebrow: 'Windows Utility',
      headline: 'Rechnen. Ohne Ballast.',
      intro:
        'CrispCalc ist ein nativer Windows-11-Taschenrechner für Tempo und Präzision - ohne UI-Ballast, mit decimal-Engine und echten Power-Modi.',
      primaryCta: {
        label: 'Download für Windows (~0,67 MB)',
        href: 'https://github.com/silasnetwin/CrispCalc/releases/download/v1.0.0/CrispCalc-v1.0.0-win-x64-framework-dependent.exe',
        external: true,
      },
      secondaryCta: {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/CrispCalc',
        external: true,
      },
      heroVisual: {
        src: '/images/crispcalc/logo.png',
        alt: 'CrispCalc Logo',
        width: 256,
        height: 256,
      },
      highlights: [
        {
          title: 'Präzise',
          description: 'Eigener Shunting-Yard-Parser mit decimal-Arithmetik - keine klassischen Gleitkomma-Überraschungen.',
        },
        {
          title: 'Nativ & leicht',
          description: '~0,67 MB Single-File-EXE (framework-dependent), native WPF-App mit dunklem Fluent-Design.',
        },
        {
          title: 'Mehr als Standard',
          description: 'Wissenschaftlich, Programmierer, Graph, 8 Umrechner und Datumsrechner in einer App.',
        },
      ],
      sections: [],
      facts: [
        { label: 'Plattform', value: 'Windows 10/11' },
        { label: 'Version', value: 'v1.0.0' },
        { label: 'Lizenz', value: 'MIT' },
        { label: 'Technik', value: 'C# / .NET 8 / WPF' },
        { label: 'Engine', value: 'decimal-Parser (Shunting-Yard)' },
        { label: 'Verteilung', value: 'Single-File EXE (~0,67 MB)' },
      ],
      privacyNote:
        'CrispCalc speichert Einstellungen lokal in %LocalAppData%\\CrispCalc\\settings.json. Keine Cloud, kein Konto, keine Telemetrie.',
      closingTitle: 'Rechnen. Ohne Ballast.',
      closingText:
        'CrispCalc ist ein kleines, natives Windows-Tool für den Rechner-Alltag - schnell, präzise und lokal.',
    },
  },
  {
    slug: 'crispdock',
    name: 'CrispDock',
    category: 'Windows Utility',
    status: 'active',
    statusLabel: 'v1.0.0',
    tagline: 'Collect. Drag. Drop.',
    summary:
      'A lightweight, ultra-fast floating drag-and-drop shelf for Windows 11. Collect files, images, and links in one place before moving them together.',
    featured: true,
    published: true,
    tech: ['C#', 'WinForms', '.NET 10', 'Win32 API', 'Windows 10/11'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/CrispDock',
        external: true,
      },
      {
        label: 'Download',
        href: 'https://github.com/silasnetwin/CrispDock/releases/download/v1.0.0/CrispDock.exe',
        external: true,
      },
    ],
    cardVisual: {
      src: '/images/crispdock/screenshots/shelf-files.png',
      alt: 'CrispDock Shelf mit gesammelten Dateien',
      width: 320,
      height: 360,
    },
    brand: {
      iconSrc: '/images/crispdock/logo.png',
      iconAlt: 'CrispDock',
      wordmark: 'CrispDock',
      productUrl: 'https://silasnet.win/crispdock/',
      githubUrl: 'https://github.com/silasnetwin/CrispDock',
      downloadUrl: 'https://github.com/silasnetwin/CrispDock/releases/download/v1.0.0/CrispDock.exe',
      releaseUrl: 'https://github.com/silasnetwin/CrispDock/releases/tag/v1.0.0',
    },
    productPage: {
      path: '/crispdock/',
      eyebrow: 'Windows Utility',
      headline: 'Your files. One place.',
      intro:
        'CrispDock ist eine leichte, native Windows-Shelf-App. Sammle Dateien, Ordner, Bilder und Links an einem schwebenden Ort — und ziehe alles gemeinsam weiter.',
      primaryCta: {
        label: 'Download für Windows',
        href: 'https://github.com/silasnetwin/CrispDock/releases/download/v1.0.0/CrispDock.exe',
        external: true,
      },
      secondaryCta: {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/CrispDock',
        external: true,
      },
      heroVisual: {
        src: '/images/crispdock/screenshots/shelf-files.png',
        alt: 'CrispDock Shelf mit gesammelten Dateien',
        width: 320,
        height: 360,
      },
      highlights: [
        {
          title: 'Sammeln',
          description: 'Dateien, Ordner, Bilder oder Links in einem schwebenden Shelf ablegen — statt Fenster hin- und herzuschieben.',
        },
        {
          title: 'Sofort da',
          description: 'Per Shake-to-Open oder globalem Hotkey erscheint CrispDock genau dann, wenn du es brauchst.',
        },
        {
          title: 'Leicht',
          description: 'Native WinForms-App für Windows 10/11 mit kleinem Idle-Footprint (~17 MB RAM laut Projekt).',
        },
      ],
      sections: [
        {
          id: 'shake',
          eyebrow: 'Shake-to-Open',
          title: 'Schütteln. Shelf erscheint.',
          description:
            'Ein schneller Links-Rechts-Shake bei gehaltener linker Maustaste öffnet das Shelf direkt am Cursor. Die Erkennung nutzt einen Low-Level-Mouse-Hook (WH_MOUSE_LL) und lässt sich in der Sensitivität anpassen oder deaktivieren.',
          bullets: ['Shake-Geste während des Ziehens', 'Einstellbare Sensitivität', 'Optional nur per Hotkey'],
        },
        {
          id: 'shelf',
          eyebrow: 'Floating Shelf',
          title: 'Ein Ort für alles, was du gerade bewegst.',
          description:
            'Das kompakte, randlose Shelf bleibt im Vordergrund und nimmt Dateien, Ordner, Bilder (als temporäre PNGs) sowie Text oder URLs auf. Jeder Eintrag zeigt Icon, Name, Größe/Typ und kann einzeln entfernt werden.',
          bullets: ['Dateien, Ordner, Bilder, Text und URLs', 'Klare Item-Karten mit Windows-Icons', 'Einzeln entfernen oder alles leeren'],
        },
        {
          id: 'workflow',
          eyebrow: 'Drag & Drop',
          title: 'Sammeln jetzt. Ablegen später.',
          description:
            'Ziehe alles gesammelt mit „Alle ziehen“ in einen anderen Ordner oder eine App — oder ziehe einzelne Items direkt heraus. Nach dem Ablegen kann sich das Shelf optional automatisch schließen.',
          bullets: ['„Alle ziehen“ für den kompletten Inhalt', 'Einzelne Items per Drag herausziehen', 'Optionales Auto-Close nach Drag-out'],
        },
        {
          id: 'zip',
          eyebrow: 'One-click ZIP',
          title: 'Alles als ZIP, sofort bereit.',
          description:
            'Mit einem Klick packt CrispDock den aktuellen Shelf-Inhalt in eine ZIP-Datei, die direkt weitergezogen werden kann — praktisch für schnelle Übergaben oder Uploads.',
          bullets: ['Ein Klick zu einer ZIP-Datei', 'ZIP direkt weiterziehen', 'Temporäre Dateien werden aufgeräumt'],
        },
        {
          id: 'shortcut',
          eyebrow: 'Global Shortcut',
          title: 'Per Hotkey immer griffbereit.',
          description:
            'CrispDock lebt im System-Tray und öffnet sich per globalem Hotkey (Standard: Strg + Shift + D, konfigurierbar). Einstellungen werden lokal in %AppData%\\CrispDock\\settings.json gespeichert.',
          bullets: ['Globaler Hotkey (Standard Strg + Shift + D)', 'Tray-Menü und Doppelklick', 'Lokale Einstellungen, optionaler Autostart'],
        },
      ],
      facts: [
        { label: 'Plattform', value: 'Windows 10/11' },
        { label: 'Version', value: 'v1.0.0' },
        { label: 'Lizenz', value: 'MIT' },
        { label: 'Technik', value: 'C# / WinForms / .NET 10' },
        { label: 'RAM', value: '~17 MB idle (laut Projekt)' },
        { label: 'Verteilung', value: 'Windows Executable (.exe)' },
      ],
      privacyNote:
        'CrispDock speichert Einstellungen lokal in %AppData%\\CrispDock\\settings.json. Temporäre Dateien für abgelegte Bilder/Text/URLs und ZIPs werden beim Entfernen oder Schließen aufgeräumt.',
      closingTitle: 'Collect anything. Move everything.',
      closingText:
        'CrispDock ist ein kleines, natives Windows-Tool für den Drag-and-Drop-Alltag - schnell, unaufdringlich und lokal.',
    },
  },
  {
    slug: 'crisprun',
    name: 'CrispRun',
    category: 'Windows Utility',
    status: 'active',
    statusLabel: 'v1.0.0',
    tagline: 'A faster way to use Windows.',
    summary:
      'A lightweight Windows 11 launcher that brings app search, calculations, conversions and system commands into one instant interface.',
    featured: true,
    published: true,
    tech: ['C#', '.NET 10', 'Windows Forms', 'Win32 API'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/silasnetwin/CrispRun',
        external: true,
      },
      {
        label: 'Download',
        href: 'https://github.com/silasnetwin/CrispRun/releases/download/v1.0.0/CrispRun.exe',
        external: true,
      },
    ],
    cardVisual: {
      src: '/images/crisprun/screenshots/crisprun-preview.png',
      alt: 'CrispRun launcher UI: calculator, unit converter, system command and web search',
      width: 702,
      height: 834,
    },
    brand: {
      iconSrc: '/images/crisprun/logo.png',
      iconAlt: 'CrispRun',
      wordmark: 'CrispRun',
      productUrl: 'https://silasnet.win/crisprun/',
      githubUrl: 'https://github.com/silasnetwin/CrispRun',
      downloadUrl: 'https://github.com/silasnetwin/CrispRun/releases/download/v1.0.0/CrispRun.exe',
      releaseUrl: 'https://github.com/silasnetwin/CrispRun/releases/tag/v1.0.0',
    },
    productPage: {
      path: '/crisprun/',
      eyebrow: 'Windows Utility',
      headline: 'A faster way to use Windows.',
      intro:
        'A lightweight Windows 11 launcher that brings app search, calculations, conversions and system commands into one instant interface.',
      primaryCta: {
        label: 'Download for Windows',
        href: 'https://github.com/silasnetwin/CrispRun/releases/download/v1.0.0/CrispRun.exe',
        external: true,
      },
      secondaryCta: {
        label: 'View on GitHub',
        href: 'https://github.com/silasnetwin/CrispRun',
        external: true,
      },
      heroVisual: {
        src: '/images/crisprun/screenshots/crisprun-preview.png',
        alt: 'CrispRun launcher UI showing calculator result',
        width: 1400,
        height: 720,
      },
      highlights: [
        { title: 'Instant', description: 'Global hotkey, fast launcher bar, and results as you type.' },
        { title: 'Native', description: 'Built with C# and Windows Forms — no Electron, no WebView2.' },
        { title: 'Local-first', description: 'Calculator and unit conversion run locally; exchange rates are cached daily.' },
      ],
      sections: [
        {
          id: 'search',
          eyebrow: 'Search everything',
          title: 'Find apps. Fast.',
          description:
            'CrispRun indexes installed applications and Start Menu entries in the background, with real icons, fuzzy matching, and frequency ranking.',
          bullets: ['Installed apps and Start Menu entries', 'Fuzzy matching and frequency ranking', 'Real app icons'],
        },
        {
          id: 'calculate',
          eyebrow: 'Calculate instantly',
          title: 'Math, right in the launcher.',
          description:
            'Type a calculation directly and get the answer as a top result. Supports operators, parentheses, and common functions.',
          bullets: ['+ - * / ^ % and parentheses', 'Functions like sqrt, sin, cos, tan, log, ln', 'Copy result with Ctrl + C'],
        },
        {
          id: 'convert',
          eyebrow: 'Convert anything',
          title: 'Units and currencies, without context switching.',
          description:
            'Convert units offline and currencies with a daily cached rate feed. CrispRun keeps the result ready to copy.',
          bullets: ['Units like km, kg, C/F, MB/GB, hours/minutes', 'Currency conversion with daily cached rates', 'Works offline after the first rate fetch'],
        },
        {
          id: 'system',
          eyebrow: 'Control Windows',
          title: 'Useful system commands, one keystroke away.',
          description:
            'Run common Windows actions directly from the launcher, including lock, sleep, shutdown, restart, IP copy, and index reload.',
          bullets: ['Lock, sleep, restart, shut down', 'Show/copy local IP, empty recycle bin', 'Open settings or reload the app index'],
        },
      ],
      facts: [
        { label: 'Platform', value: 'Windows 11' },
        { label: 'Version', value: 'v1.0.0' },
        { label: 'License', value: 'MIT' },
        { label: 'Tech', value: 'C# / .NET 10 / Windows Forms' },
        { label: 'Hotkey', value: 'Ctrl + Space (configurable)' },
        { label: 'Distribution', value: 'Windows Executable (.exe)' },
      ],
      privacyNote:
        'CrispRun stores settings locally in %AppData%\\CrispRun\\settings.json. Currency rates are cached locally in %AppData%\\CrispRun\\rates.json; calculator and unit conversion run locally.',
      closingTitle: 'A faster way to use Windows.',
      closingText:
        'CrispRun is a native Windows launcher built for speed: search, calculate, convert, and run commands from one interface.',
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
