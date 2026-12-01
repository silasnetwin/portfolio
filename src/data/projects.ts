export type StatusTone = 'active' | 'quiet' | 'outline'
export type ArtTone = 'ink' | 'sand' | 'sage' | 'sky' | 'clay'
export type ArtPattern = 'grid' | 'contour' | 'stripes' | 'arcs' | 'bars'

export interface ProjectLink {
  label: string
  href: string
  kind?: 'github' | 'website'
}

export interface Project {
  id: string
  index: string
  name: string
  kind: string
  summary: string
  tech: string[]
  status: {
    label: string
    tone: StatusTone
  }
  art: {
    initials: string
    tone: ArtTone
    pattern: ArtPattern
    caption: string
  }
  /** Only render links that actually exist. Never invent a project URL. */
  links: ProjectLink[]
  /** `wide` occupies 7 columns, `half` 5, `third` 4 on the desktop bento. */
  layout: 'wide' | 'half' | 'third'
}

export const projects: Project[] = [
  {
    id: 'sonabar',
    index: '01',
    name: 'SonaBar',
    kind: 'Windows desktop app',
    summary:
      'A desktop companion for Windows — an ongoing experiment in building native software that feels quiet, quick and genuinely useful.',
    tech: ['C#', '.NET', 'Windows'],
    status: { label: 'In development', tone: 'active' },
    art: { initials: 'SB', tone: 'ink', pattern: 'bars', caption: 'DESKTOP / 01' },
    links: [],
    layout: 'wide',
  },
  {
    id: 'clover-valley',
    index: '02',
    name: 'CLOVER VALLEY',
    kind: 'Roblox farming game',
    summary:
      "A Roblox farming game in progress. It's my way into the full Roblox toolchain — the world, the systems, the UI and the details that make a place feel alive.",
    tech: ['Roblox Studio', 'Luau', 'Game design'],
    status: { label: 'In development', tone: 'active' },
    art: { initials: 'CV', tone: 'sage', pattern: 'contour', caption: 'ROBLOX / 02' },
    links: [],
    layout: 'half',
  },
  {
    id: 'freebuildpractice',
    index: '03',
    name: 'FREEBUILDPRACTICE',
    kind: 'Fortnite UEFN',
    summary:
      'A UEFN practice island where I test movement, building and level ideas before they become something bigger.',
    tech: ['UEFN', 'Verse', 'Level design'],
    status: { label: 'In development', tone: 'active' },
    art: { initials: 'FB', tone: 'clay', pattern: 'stripes', caption: 'UEFN / 03' },
    links: [],
    layout: 'third',
  },
  {
    id: 'homelab',
    index: '04',
    name: 'Homelab',
    kind: 'Self-hosted infra',
    summary:
      'A small homelab for containers, services and the occasional late-night networking detour. Equal parts utility and curiosity.',
    tech: ['Linux', 'Proxmox', 'Docker'],
    status: { label: 'Ongoing', tone: 'quiet' },
    art: { initials: 'HL', tone: 'sky', pattern: 'grid', caption: 'INFRA / 04' },
    links: [],
    layout: 'third',
  },
  {
    id: 'vault',
    index: '05',
    name: 'VAULT',
    kind: 'Library concept',
    summary:
      'A personal digital library concept: one calm place for the things I want to keep, find and come back to.',
    tech: ['TypeScript', 'React', 'Supabase'],
    status: { label: 'Concept', tone: 'outline' },
    art: { initials: 'VT', tone: 'sand', pattern: 'arcs', caption: 'CONCEPT / 05' },
    links: [],
    layout: 'third',
  },
]
