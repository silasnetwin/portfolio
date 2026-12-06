import { ArrowUpRight } from 'lucide-react'

import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

const featured = projects.filter((p) => p.published && p.featured)

export function FeaturedProjects() {
  return (
    <section id="projekte" className="pb-20 sm:pb-28 lg:pb-32">
      <div className="shell-wide">
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div>
            <p className="eyebrow mb-4">Projekte</p>
            <h2 className="h2">Was ich baue.</h2>
          </div>
        </div>

        <div className="grid gap-5">
          {featured.map((project, index) => {
            const square = project.cardVisual?.width === project.cardVisual?.height
            return (
              <Reveal key={project.slug} delay={index * 0.04}>
                <article className="overflow-hidden rounded-[2rem] bg-dark text-white dark:border dark:border-line">
                  <div className="grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
                    <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12 xl:p-14">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-sm font-medium text-white/65">{project.category}</span>
                          <span className="rounded-full border border-white/15 px-2.5 py-1 text-[0.7rem] font-medium text-white/60">
                            {project.statusLabel}
                          </span>
                        </div>

                        <h3 className="mt-10 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.96] font-[550] tracking-[-0.045em]">
                          {project.name}
                        </h3>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-white/68 sm:text-[1.0625rem]">
                          {project.summary}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.tech.slice(0, 4).map((t) => (
                            <span key={t} className="rounded-full bg-white/8 px-3 py-1.5 text-xs text-white/70">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-12 flex flex-wrap gap-3">
                        {project.productPage && (
                          <a
                            href={project.productPage.path}
                            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-white/90"
                          >
                            {project.name} entdecken
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        )}
                        {project.links[0] && (
                          <a
                            href={project.links[0].href}
                            target={project.links[0].external ? '_blank' : undefined}
                            rel={project.links[0].external ? 'noreferrer noopener' : undefined}
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
                          >
                            {project.links[0].label}
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="relative min-h-[320px] bg-dark-2 lg:min-h-[560px]">
                      <div className="absolute inset-0 p-5 sm:p-7 lg:p-8 lg:pl-0">
                        <div className={`h-full overflow-hidden rounded-[1.25rem] border border-white/8 shadow-[0_24px_80px_rgba(0,0,0,0.35)] ${square ? 'flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(99,102,241,0.18),transparent_45%),linear-gradient(180deg,#1a1a1d,#141416)]' : ''}`}>
                          {project.cardVisual && (
                            <img
                              src={project.cardVisual.src}
                              alt={project.cardVisual.alt}
                              width={project.cardVisual.width}
                              height={project.cardVisual.height}
                              className={square ? 'h-auto w-[min(16rem,55vw)]' : 'h-full w-full object-cover object-top-left'}
                              loading={index === 0 ? 'eager' : 'lazy'}
                              decoding="async"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
