import { ArrowUpRight } from 'lucide-react'

import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

const featured = projects.filter((p) => p.published && p.featured).slice(0, 4)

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
            const visual = project.cardVisual
            const square = visual?.width === visual?.height
            const screenshot = !!visual && !square && (visual.src.includes('/screenshots/') || (visual.width ?? 0) < 900)
            const wideScreenshot = screenshot && (visual?.width ?? 0) > (visual?.height ?? 0)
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
                        <div className={`h-full overflow-hidden rounded-[1.25rem] border border-white/8 shadow-[0_24px_80px_rgba(0,0,0,0.35)] ${square ? 'relative flex items-center justify-center bg-[linear-gradient(180deg,#1d1d20_0%,#141416_100%)]' : ''}`}>
                          {visual && !square && !screenshot && (
                            <img
                              src={visual.src}
                              alt={visual.alt}
                              width={visual.width}
                              height={visual.height}
                              className="h-full w-full object-cover object-top-left"
                              loading={index === 0 ? 'eager' : 'lazy'}
                              decoding="async"
                            />
                          )}
                          {visual && screenshot && (
                            <div className={`relative flex h-full w-full items-center ${wideScreenshot ? 'justify-end p-4 sm:p-6 lg:py-8 lg:pr-0 lg:pl-6' : 'justify-center p-8 sm:p-10'}`}>
                              {!wideScreenshot && <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(45,160,120,0.12),transparent_45%)]" aria-hidden="true" />}
                              <img
                                src={visual.src}
                                alt={visual.alt}
                                width={visual.width}
                                height={visual.height}
                                className={
                                  wideScreenshot
                                    ? 'relative w-full max-w-none rounded-[1rem] shadow-[0_24px_80px_rgba(0,0,0,0.38)] ring-1 ring-white/10 lg:rounded-r-none lg:rounded-l-[1rem]'
                                    : 'relative w-[280px] max-w-full rounded-[1rem] shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:w-[320px]'
                                }
                                loading={index === 0 ? 'eager' : 'lazy'}
                                decoding="async"
                              />
                            </div>
                          )}
                          {project.cardVisual && square && (
                            <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-9">
                              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.07),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.04),transparent_24%)]" aria-hidden="true" />
                              <div className="relative flex items-start justify-between gap-4">
                                <div className="flex items-center gap-4">
                                  <div className="flex size-16 items-center justify-center rounded-[1.25rem] bg-white/[0.06] ring-1 ring-white/10 sm:size-20">
                                    <img
                                      src={project.cardVisual.src}
                                      alt={project.cardVisual.alt}
                                      width={project.cardVisual.width}
                                      height={project.cardVisual.height}
                                      className="size-10 object-contain sm:size-12"
                                      loading={index === 0 ? 'eager' : 'lazy'}
                                      decoding="async"
                                    />
                                  </div>
                                  <div>
                                    <p className="text-xl font-[550] tracking-[-0.03em] text-white sm:text-2xl">{project.name}</p>
                                    <p className="mt-1 text-sm text-white/50">{project.category}</p>
                                  </div>
                                </div>
                                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.68rem] font-medium text-white/60">{project.statusLabel}</span>
                              </div>

                              <div className="relative my-8">
                                <p className="max-w-sm text-[1.6rem] leading-[1.08] font-[550] tracking-[-0.04em] text-white sm:text-[2rem]">
                                  {project.tagline}
                                </p>
                                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/58">
                                  {project.name === 'CrispShot'
                                    ? 'Capture, annotate and extract text locally on Windows.'
                                    : project.name === 'CrispDock'
                                      ? 'A floating shelf for files, images, links and quick ZIP handoff.'
                                      : project.name === 'CrispRun'
                                        ? 'Search apps, calculate, convert, and run system commands instantly.'
                                        : project.summary}
                                </p>
                              </div>

                              <div className="relative flex flex-wrap gap-2">
                                {(project.name === 'CrispShot'
                                  ? ['Capture', 'Annotate', 'Offline OCR', 'QuickCopy']
                                  : project.name === 'CrispDock'
                                    ? ['Shake-to-Open', 'Floating Shelf', 'Drag & Drop', 'One-click ZIP']
                                    : project.name === 'CrispRun'
                                      ? ['App Search', 'Calculator', 'Converter', 'System Commands']
                                      : project.tech.slice(0, 4)
                                ).map((t) => (
                                  <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.7rem] text-white/68">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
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
