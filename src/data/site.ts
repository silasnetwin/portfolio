export const site = {
  name: 'Silas',
  handle: 'silas9k',
  role: 'Developer / Digital Creator',
  url: 'https://portfolio.silasnet.win',
  title: 'Silas — Developer & Digital Creator',
  description:
    'Silas (silas9k) is a developer and digital creator building across web, software, games and self-hosted infrastructure.',
  keywords: [
    'Silas',
    'silas9k',
    'developer portfolio',
    'full-stack development',
    'Roblox development',
    'Fortnite UEFN',
    'self-hosting',
    'homelab',
  ],
  // The verified GitHub account behind this repository. The old `silas9k`
  // profile URL does not resolve, so this points at the real account.
  github: {
    label: '@silasnetwin',
    url: 'https://github.com/silasnetwin',
  },
  // Intentionally empty. Add the address here when it exists — the contact
  // section shows a neutral "coming soon" state until then.
  email: '',
  // The only other link we can state without inventing one.
  socials: [] as { label: string; url: string }[],
  availability: 'Currently building CLOVER VALLEY and SonaBar.',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ],
  disciplines: [
    'Full-stack development',
    'Web',
    'Software engineering',
    'Game development',
    'Fortnite UEFN',
    'Roblox',
    'Homelabs',
    'AI-assisted development',
    'UI / UX design',
  ],
} as const

export type SiteConfig = typeof site
