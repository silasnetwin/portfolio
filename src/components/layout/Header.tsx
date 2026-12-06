import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

import { Logo } from '@/components/ui/Logo'
import { ProjectBrandMenu } from '@/components/project/ProjectBrandMenu'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { projects } from '@/data/projects'
import { site } from '@/data/site'
import { cn } from '@/lib/cn'

export function Header({ projectSlug }: { projectSlug?: string }) {
  const project = projectSlug ? projects.find((p) => p.slug === projectSlug) : undefined
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const contactHref = site.email ? `mailto:${site.email}` : site.github.url
  const contactExternal = !site.email

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-on-ink"
      >
        Zum Inhalt springen
      </a>

      <div className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <header
          className={cn(
            'mx-auto flex h-20 max-w-5xl items-center justify-between rounded-full border px-4 sm:px-5 transition-[background-color,border-color,box-shadow] duration-300',
            scrolled || open
              ? 'border-line/80 bg-header-bg shadow-[0_1px_0_rgba(23,23,25,0.03)] backdrop-blur-xl dark:shadow-[0_1px_0_rgba(255,255,255,0.04)]'
              : 'border-transparent bg-transparent',
          )}
        >
          {project?.brand ? (
            <ProjectBrandMenu project={project} />
          ) : (
            <a href="/" aria-label="silasnetwin Startseite" className="inline-flex items-center gap-2 text-ink">
              <Logo className="size-16 sm:size-[4.5rem]" />
            </a>
          )}

          <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 md:flex">
            {site.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                className="text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <a
              href={contactHref}
              {...(contactExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-sm font-medium text-on-ink transition-colors hover:opacity-90"
            >
              Kontakt
            </a>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-alt"
              aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-40 bg-bg md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
        >
          <div className="shell flex h-full flex-col px-6 pt-28 pb-10">
            <nav className="flex flex-col gap-6" aria-label="Mobile Navigation">
              {site.nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  {...(item.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  className="text-3xl font-[550] tracking-[-0.03em] text-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={contactHref}
                onClick={() => setOpen(false)}
                {...(contactExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                className="text-3xl font-[550] tracking-[-0.03em] text-ink"
              >
                Kontakt
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
