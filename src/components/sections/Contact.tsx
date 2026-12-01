import { ArrowUpRight, Mail } from 'lucide-react'

import { site } from '@/data/site'

import { GitHubIcon } from '../ui/GitHubIcon'
import { Reveal } from '../ui/Reveal'

export function Contact() {
  const email = site.email.trim()

  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-8 pb-16 sm:pt-12 lg:pt-16">
      <div className="shell">
        <Reveal>
          <div className="on-dark bg-night text-cream relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <p className="label text-cream/55 flex items-center gap-2">
                  <span className="bg-lime size-1.5 rounded-full" aria-hidden="true" />
                  04 / Contact
                </p>
                <h2 id="contact-title" className="h2 text-cream mt-6 max-w-[15ch]">
                  Let’s make something worth using.
                </h2>
                <p className="lede text-cream/65 mt-6 max-w-[46ch]">
                  Open to good builds, technical conversations and projects that need another pair
                  of hands. GitHub is the fastest way to find me.
                </p>
              </div>

              <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
                <ul className="border-cream/15 border-t">
                  <li>
                    <a
                      href={site.github.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group border-cream/15 flex items-center justify-between gap-4 border-b py-5"
                    >
                      <span className="flex items-center gap-3 text-[15px] font-medium">
                        <GitHubIcon className="text-cream/60 group-hover:text-lime size-4 transition-colors" />
                        GitHub
                      </span>
                      <span className="label flex items-center gap-2 text-cream/65 transition-colors group-hover:text-lime">
                        {site.github.label}
                        <ArrowUpRight
                          className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>

                  <li>
                    {email ? (
                      <a
                        href={`mailto:${email}`}
                        className="group border-cream/15 flex items-center justify-between gap-4 border-b py-5"
                      >
                        <span className="flex items-center gap-3 text-[15px] font-medium">
                          <Mail className="text-cream/60 group-hover:text-lime size-4 transition-colors" />
                          Email
                        </span>
                        <span className="label flex items-center gap-2 text-cream/65 transition-colors group-hover:text-lime">
                          {email}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    ) : (
                      <div
                        className="border-cream/15 flex items-center justify-between gap-4 border-b py-5"
                        aria-label="Email — coming soon"
                      >
                        <span className="flex items-center gap-3 text-[15px] font-medium">
                          <Mail className="text-cream/60 size-4" aria-hidden="true" />
                          Email
                        </span>
                        <span className="label text-cream/60">Coming soon</span>
                      </div>
                    )}
                  </li>
                </ul>

                <p className="label mt-6 text-cream/55">{site.url.replace('https://', '')}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
