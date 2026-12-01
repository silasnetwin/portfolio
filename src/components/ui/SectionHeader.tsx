import type { ReactNode } from 'react'

interface SectionHeaderProps {
  index: string
  label: string
  title: ReactNode
  note?: ReactNode
  meta?: string
  headingId: string
}

/**
 * Shared editorial section intro: a hairline label rail, a display heading in
 * seven columns, and an optional note in the right rail.
 */
export function SectionHeader({ index, label, title, note, meta, headingId }: SectionHeaderProps) {
  return (
    <div className="shell">
      <div className="rule flex items-center justify-between gap-6 pt-5">
        <p className="label text-ink-3 flex items-center gap-2">
          <span className="text-ink">{index}</span>
          <span aria-hidden="true" className="text-line">
            /
          </span>
          <span>{label}</span>
        </p>
        {meta ? <p className="label text-ink-3 hidden sm:block">{meta}</p> : null}
      </div>
      <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
        <h2 id={headingId} className="h2 lg:col-span-7">
          {title}
        </h2>
        {note ? (
          <p className="body-copy text-ink-2 max-w-[44ch] lg:col-span-4 lg:col-start-9 lg:pt-1">
            {note}
          </p>
        ) : null}
      </div>
    </div>
  )
}
