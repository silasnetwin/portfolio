import { ArrowUpRight } from 'lucide-react'

import { projects } from '@/data/projects'
import { site } from '@/data/site'

import { ProjectCard } from '../ui/ProjectCard'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-24 sm:pt-28 lg:pt-32">
      <SectionHeader
        index="02"
        label="Selected work"
        headingId="work-title"
        title={
          <>
            Things I’m
            <br className="hidden sm:block" /> building.
          </>
        }
        note="A living list of active builds, long-running experiments and one concept. Some are private or unfinished — public links will appear when there is something worth sharing."
        meta="05 projects"
      />

      <div className="shell mt-12 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={Math.min(index * 0.05, 0.2)}
            className={
              project.layout === 'wide'
                ? 'md:col-span-2 lg:col-span-7'
                : project.layout === 'half'
                  ? 'md:col-span-2 lg:col-span-5'
                  : 'md:col-span-1 lg:col-span-4'
            }
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal className="shell mt-8">
        <div className="border-line flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-3 max-w-[62ch] text-[13px] leading-relaxed">
            Status reflects where each project is today. Nothing here is presented as launched
            before it is.
          </p>
          <a
            href={site.github.url}
            target="_blank"
            rel="noreferrer noopener"
            className="link-underline text-ink inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium"
          >
            More experiments on GitHub
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
