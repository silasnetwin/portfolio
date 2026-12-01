import { cn } from '@/lib/cn'

interface WordmarkProps {
  className?: string
  href?: string
  label?: string
}

/** Lowercase wordmark with the single lime accent used across the site. */
export function Wordmark({ className, href = '#top', label }: WordmarkProps) {
  return (
    <a
      href={href}
      aria-label={label ?? 'Silas — back to top'}
      className={cn(
        'text-ink inline-flex shrink-0 items-start gap-[0.12em] text-[17px] leading-none font-semibold tracking-[-0.045em]',
        className,
      )}
    >
      <span>silas9k</span>
      <span aria-hidden="true" className="bg-lime-deep mt-[0.1em] size-[0.34em] rounded-full" />
    </a>
  )
}
