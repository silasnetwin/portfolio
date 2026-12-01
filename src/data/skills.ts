export interface SkillGroup {
  id: string
  index: string
  title: string
  description: string
  items: string[]
}

/**
 * A working toolkit, not a proficiency ranking. Keep entries truthful: these
 * are things Silas actually uses or is actively learning, not a claim of
 * expert-level mastery in every item.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'development',
    index: '01',
    title: 'Development',
    description: 'Languages and fundamentals I build with.',
    items: ['TypeScript', 'JavaScript', 'C#', 'Python', 'HTML', 'CSS'],
  },
  {
    id: 'technologies',
    index: '02',
    title: 'Technologies',
    description: 'Frameworks, services and tools in the loop.',
    items: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Git', 'Docker'],
  },
  {
    id: 'platforms',
    index: '03',
    title: 'Platforms',
    description: 'Places where the work actually runs.',
    items: [
      'UEFN',
      'Roblox Studio',
      'Linux',
      'Proxmox',
      'Self-hosting',
      'AI-assisted development',
      'UI / UX design',
    ],
  },
]
