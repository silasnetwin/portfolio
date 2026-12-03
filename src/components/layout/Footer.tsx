import { Logo } from '@/components/ui/Logo'
import { site } from '@/data/site'

export function Footer() {
  return (
    <footer className="pb-10 sm:pb-14">
      <div className="shell">
        <div className="flex flex-col items-center justify-between gap-5 border-t border-line pt-8 sm:flex-row">
          <div className="flex items-center gap-3 text-ink">
            <Logo className="size-10" />
            <span className="text-sm font-medium">{site.handle}</span>
          </div>

          <div className="flex items-center gap-5 text-sm text-muted">
            <a
              href={site.github.url}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
