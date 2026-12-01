import { ArrowUpRight } from 'lucide-react'

import { Reveal } from '@/components/ui/Reveal'

export function FeaturedSonaBar() {
  return (
    <section id="sonabar" className="pb-20 sm:pb-28 lg:pb-32">
      <div className="shell-wide">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] bg-dark text-white dark:border dark:border-line">
            <div className="grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12 xl:p-14">
                <div>
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/sonabar/logo.png"
                      alt=""
                      width={44}
                      height={44}
                      className="size-11 rounded-xl"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-white/65">Windows App</span>
                  </div>

                  <h2 className="mt-10 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.96] font-[550] tracking-[-0.045em]">
                    SonaBar
                  </h2>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-white/68 sm:text-[1.0625rem]">
                    Private, lokale Diktierung für Windows. Sprache zu Text — direkt auf deinem
                    Gerät.
                  </p>
                </div>

                <div className="mt-12">
                  <a
                    href="/sonabar/"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-white/90"
                  >
                    SonaBar entdecken
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="relative min-h-[320px] bg-dark-2 lg:min-h-[560px]">
                <div className="absolute inset-0 p-5 sm:p-7 lg:p-8 lg:pl-0">
                  <div className="h-full overflow-hidden rounded-[1.25rem] border border-white/8 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
                    <img
                      src="/images/sonabar/home-light.png"
                      alt="SonaBar Benutzeroberfläche"
                      width={1200}
                      height={750}
                      className="h-full w-full object-cover object-top-left"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
