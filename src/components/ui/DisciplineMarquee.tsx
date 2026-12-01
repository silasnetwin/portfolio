import { site } from '@/data/site'
import { cn } from '@/lib/cn'

/** A slow, single-line index of disciplines. Pauses on hover; static on reduce. */
export function DisciplineMarquee() {
  return (
    <div className="marquee border-line overflow-hidden border-y py-4" aria-label="Areas I work in">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
            className={cn('flex shrink-0 items-center', copy === 1 && 'marquee-dup')}
          >
            {site.disciplines.map((discipline) => (
              <li
                key={`${copy}-${discipline}`}
                className="label text-ink-3 flex items-center gap-6 px-6 sm:gap-8 sm:px-8"
              >
                <span className="bg-lime-deep size-1 shrink-0 rounded-full" aria-hidden="true" />
                <span className="whitespace-nowrap">{discipline}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
