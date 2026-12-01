import { ArrowUp, ArrowUpRight } from 'lucide-react'

import { site } from '@/data/site'

import { GitHubIcon } from '../ui/GitHubIcon'
import { Wordmark } from '../ui/Wordmark'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-line border-t">
      <div className="shell flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Wordmark />
          <span aria-hidden="true" className="bg-line hidden h-3 w-px sm:block" />
          <p className="text-ink-3 text-[13px]">Developer / Digital Creator</p>
        </div>

        <div className="label text-ink-3 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>© {year} Silas</span>
          <a
            href={site.github.url}
            target="_blank"
            rel="noreferrer noopener"
            className="link-underline inline-flex items-center gap-1.5"
          >
            <GitHubIcon className="size-3" />
            GitHub
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
          <a href="#top" className="link-underline inline-flex items-center gap-1.5">
            Back to top
            <ArrowUp className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
