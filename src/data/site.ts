export type NavItem = { label: string; href: string; external?: boolean }

export const site = {
  name: 'Silas',
  handle: 'silasnetwin',
  url: 'https://silasnet.win',
  title: 'silasnetwin — Software, Apps und digitale Produkte',
  description:
    'Silas (silasnetwin) entwickelt Software, Apps und digitale Produkte. Aktuell im Fokus: SonaBar.',
  locale: 'de_DE',
  email: '',
  github: {
    label: 'GitHub',
    handle: '@silasnetwin',
    url: 'https://github.com/silasnetwin',
  },
  nav: [
    { label: 'SonaBar', href: '/sonabar/' },
    { label: 'CrispShot', href: '/crispshot/' },
    { label: 'CrispCalc', href: '/crispcalc/' },
    { label: 'CrispDock', href: '/crispdock/' },
    { label: 'CrispRun', href: '/crisprun/' },
    { label: 'Über mich', href: '/#ueber-mich' },
    { label: 'GitHub', href: 'https://github.com/silasnetwin', external: true },
  ] satisfies NavItem[],
} as const

export type Site = typeof site
