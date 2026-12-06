import { ArrowLeft, ArrowUpRight } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'
import type { Project } from '@/data/projects'

export function ProductPage({
  project,
  productBrand = false,
  extraCta,
}: {
  project: Project
  /** When true, the header shows the project's own brand menu (logo + context menu). */
  productBrand?: boolean
  extraCta?: { label: string; href: string }
}) {
  const page = project.productPage
  if (!page) return null
  const squareHero = page.heroVisual.width === page.heroVisual.height

  return (
    <>
      <Header projectSlug={productBrand ? project.slug : undefined} />
      <main id="main-content">
        <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24">
          <div className="shell-wide">
            <Reveal>
              <a
                href="/"
                className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft size={15} aria-hidden="true" /> Zurück
              </a>

              <div className="max-w-4xl">
                <p className="eyebrow mb-5">{page.eyebrow}</p>
                <h1 className="h1 max-w-[12ch]">{page.headline}</h1>
                <p className="body-lg mt-7 max-w-2xl">{page.intro}</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  {page.primaryCta && (
                    <a
                      href={page.primaryCta.href}
                      target={page.primaryCta.external ? '_blank' : undefined}
                      rel={page.primaryCta.external ? 'noreferrer noopener' : undefined}
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-on-ink transition-colors hover:opacity-90"
                    >
                      {page.primaryCta.label} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {page.secondaryCta && (
                    <a
                      href={page.secondaryCta.href}
                      target={page.secondaryCta.external ? '_blank' : undefined}
                      rel={page.secondaryCta.external ? 'noreferrer noopener' : undefined}
                      className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
                    >
                      {page.secondaryCta.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  {extraCta && (
                    <a
                      href={extraCta.href}
                      className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
                    >
                      {extraCta.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="media-frame mt-14 p-3 sm:p-4 lg:mt-16 lg:p-5 shadow-[0_24px_80px_rgba(23,23,25,0.08)]">
                {squareHero ? (
                  <div className="flex items-center justify-center rounded-[1.1rem] bg-[radial-gradient(circle_at_50%_35%,rgba(99,102,241,0.12),transparent_45%),linear-gradient(180deg,var(--color-surface-alt),var(--color-surface))] px-8 py-16 sm:py-20">
                    <img
                      src={page.heroVisual.src}
                      alt={page.heroVisual.alt}
                      width={page.heroVisual.width}
                      height={page.heroVisual.height}
                      className="h-auto w-[min(18rem,70vw)]"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ) : (
                  <img
                    src={page.heroVisual.src}
                    alt={page.heroVisual.alt}
                    width={page.heroVisual.width}
                    height={page.heroVisual.height}
                    className="w-full rounded-[1.1rem]"
                    loading="eager"
                    decoding="async"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="pb-20 sm:pb-28">
          <div className="shell-wide">
            <div className="grid gap-4 md:grid-cols-3">
              {page.highlights.map((h, i) => (
                <Reveal key={h.title} delay={i * 0.04}>
                  <div className="rounded-[1.5rem] border border-line bg-surface p-7">
                    <p className="label mb-4">0{i + 1}</p>
                    <h2 className="text-xl font-[550] tracking-[-0.02em] text-ink">{h.title}</h2>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{h.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {page.sections.map((section, i) => (
          <section key={section.id} className="border-t border-line py-20 sm:py-28 lg:py-32">
            <div className="shell-wide">
              <div className={`grid items-center gap-10 lg:gap-16 ${section.visual ? (i % 2 === 1 ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]' : 'lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]') : ''}`}>
                <Reveal className={section.visual && i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div>
                    <p className="eyebrow mb-3">{section.eyebrow}</p>
                    <h2 className="h2 max-w-[12ch]">{section.title}</h2>
                    <p className="body mt-6 max-w-xl">{section.description}</p>
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-6 space-y-2 text-sm leading-6 text-muted">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink/30" />{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
                {section.visual && (
                  <Reveal delay={0.05} className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="media-frame p-3 sm:p-4">
                      {section.visual.width === section.visual.height ? (
                        <div className="flex items-center justify-center rounded-[1.1rem] bg-surface-alt px-8 py-14">
                          <img
                            src={section.visual.src}
                            alt={section.visual.alt}
                            width={section.visual.width}
                            height={section.visual.height}
                            className="h-auto w-[min(14rem,60vw)]"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      ) : (
                        <img
                          src={section.visual.src}
                          alt={section.visual.alt}
                          width={section.visual.width}
                          height={section.visual.height}
                          className="w-full rounded-[1.1rem]"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        ))}

        <section className="border-t border-line py-20 sm:py-28 lg:py-32">
          <div className="shell-wide">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
              <Reveal>
                <div>
                  <p className="eyebrow mb-3">Details</p>
                  <h2 className="h2 max-w-[10ch]">Kurz und klar.</h2>
                  <p className="body mt-6 max-w-xl">{page.privacyNote}</p>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <dl className="divide-y divide-line border-y border-line">
                  {page.facts.map((fact) => (
                    <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6">
                      <dt className="text-sm font-medium text-soft">{fact.label}</dt>
                      <dd className="text-sm font-medium text-ink">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-28 lg:pb-32">
          <div className="shell-wide">
            <Reveal>
              <div className="rounded-[2rem] bg-dark px-8 py-12 text-white sm:px-10 md:px-14 md:py-16 lg:flex lg:items-end lg:justify-between lg:gap-12">
                <div className="max-w-2xl">
                  <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] font-[550] tracking-[-0.045em]">
                    {page.closingTitle}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/68">
                    {page.closingText}
                  </p>
                </div>
                <div className="mt-10 flex flex-wrap gap-4 lg:mt-0">
                  {page.primaryCta && (
                    <a
                      href={page.primaryCta.href}
                      target={page.primaryCta.external ? '_blank' : undefined}
                      rel={page.primaryCta.external ? 'noreferrer noopener' : undefined}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-white/90"
                    >
                      {page.primaryCta.label} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
                  >
                    Zur Startseite
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
