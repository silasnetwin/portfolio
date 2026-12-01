import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { site } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/cn'

import { GitHubIcon } from '../ui/GitHubIcon'
import { Wordmark } from '../ui/Wordmark'

const sectionIds = site.nav.map((item) => item.href.replace('#', ''))

export function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(24)
  const active = useActiveSection(sectionIds)
  const panelRef = useRef<HTMLDivElement>(null)

  useLockBodyScroll(open)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (query.matches) setOpen(false)
    }

    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!open) return

    const panel = panelRef.current
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null

    const getFocusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      ).filter((element) => element.offsetParent !== null)

    getFocusable()[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const nodes = getFocusable()
      if (nodes.length === 0) return

      const first = nodes[0]
      const last = nodes[nodes.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previous?.focus()
    }
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
          solid
            ? 'border-line bg-paper/90 supports-[backdrop-filter]:bg-paper/80 backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-6">
          <Wordmark />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {site.nav.map((item) => {
              const id = item.href.replace('#', '')
              const isActive = active === id

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative py-2 text-[13.5px] transition-colors duration-200',
                    isActive ? 'text-ink' : 'text-ink-3 hover:text-ink',
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'bg-lime-deep absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full transition-opacity duration-200',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={site.github.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`GitHub profile (${site.github.label})`}
              className="text-ink hover:bg-ink/[0.06] inline-flex size-10 items-center justify-center rounded-full transition-colors duration-200"
            >
              <GitHubIcon className="size-[18px]" />
            </a>

            <a
              href="#contact"
              className="bg-ink text-paper hover:bg-ink/85 ml-1 hidden h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-colors duration-200 sm:inline-flex"
            >
              Get in touch
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="text-ink hover:bg-ink/[0.06] inline-flex size-10 items-center justify-center rounded-full transition-colors duration-200 lg:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="bg-paper fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto lg:hidden"
          >
            <div className="shell flex min-h-full flex-col justify-between py-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {site.nav.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-line flex items-baseline justify-between gap-6 border-b py-5 text-[clamp(2rem,9vw,2.75rem)] leading-none tracking-[-0.04em]"
                  >
                    <span>{item.label}</span>
                    <span className="label text-ink-3">0{index + 1}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-12">
                <p className="label text-ink-3">Currently</p>
                <p className="text-ink-2 mt-2 max-w-[34ch] text-sm leading-relaxed">
                  {site.availability}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={site.github.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="bg-ink text-paper inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium"
                  >
                    <GitHubIcon className="size-4" />
                    GitHub
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="border-ink/20 text-ink inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium"
                  >
                    Get in touch
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
                <p className="label text-ink-3 mt-8">{site.url.replace('https://', '')}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
