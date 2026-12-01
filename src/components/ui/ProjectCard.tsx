import { ArrowUpRight } from 'lucide-react'

import type { Project } from '@/data/projects'
import { cn } from '@/lib/cn'

import { GitHubIcon } from './GitHubIcon'
import { ProjectArt } from './ProjectArt'
import { StatusPill } from './StatusPill'

const layouts: Record<Project['layout'], { art: string; pad: string; title: string }> = {
  wide: {
    art: 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/8.6]',
    pad: 'p-6 sm:p-7 lg:p-8',
    title: 'text-[clamp(2rem,3.6vw,2.9rem)]',
  },
  half: {
    art: 'aspect-[4/3] sm:aspect-[16/10]',
    pad: 'p-6 sm:p-7',
    title: 'text-[clamp(1.9rem,3.2vw,2.6rem)]',
  },
  third: {
    art: 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/11]',
    pad: 'p-6',
    title: 'text-[clamp(1.5rem,2.1vw,1.9rem)]',
  },
}

export function ProjectCard({ project }: { project: Project }) {
  const layout = layouts[project.layout]

  return (
    <article
      className={cn(
        'surface-card group hover:border-ink/25 flex flex-col overflow-hidden rounded-[1.75rem] transition-colors duration-300',
      )}
    >
      <ProjectArt
        initials={project.art.initials}
        caption={project.art.caption}
        tone={project.art.tone}
        pattern={project.art.pattern}
        className={layout.art}
      />

      <div className={cn('flex flex-1 flex-col', layout.pad)}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="label text-ink-3 flex min-w-0 items-center gap-2">
            <span className="text-ink">{project.index}</span>
            <span aria-hidden="true" className="text-line">
              /
            </span>
            <span>{project.kind}</span>
          </p>
          <StatusPill label={project.status.label} tone={project.status.tone} />
        </div>

        <h3 className={cn('mt-6 leading-[1.02] font-medium tracking-[-0.04em]', layout.title)}>
          {project.name}
        </h3>

        <p className="text-ink-2 mt-3 max-w-[46ch] text-[15px] leading-[1.6]">{project.summary}</p>

        <div className="mt-auto pt-8">
          <ul className="text-ink-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[10.5px] tracking-[0.09em] uppercase">
            {project.tech.map((item, index) => (
              <li key={item} className="flex items-center gap-2.5">
                <span>{item}</span>
                {index < project.tech.length - 1 ? (
                  <span aria-hidden="true" className="text-line">
                    /
                  </span>
                ) : null}
              </li>
            ))}
          </ul>

          {project.links.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-4">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline text-ink inline-flex items-center gap-1.5 text-[13px] font-medium"
                >
                  {link.kind === 'github' ? (
                    <GitHubIcon className="size-3.5" />
                  ) : (
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  )
}
