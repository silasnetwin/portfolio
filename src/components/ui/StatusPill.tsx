import type { StatusTone } from '@/data/projects'
import { cn } from '@/lib/cn'

const tones: Record<StatusTone, { pill: string; dot: string }> = {
  active: { pill: 'border-ink/15 bg-lime/55 text-ink', dot: 'bg-ink' },
  quiet: { pill: 'border-ink/12 bg-paper-deep/70 text-ink-2', dot: 'bg-ink-3' },
  outline: {
    pill: 'border-ink/15 bg-transparent text-ink-2',
    dot: 'border border-ink-3 bg-transparent',
  },
}

export function StatusPill({ label, tone }: { label: string; tone: StatusTone }) {
  const styles = tones[tone]

  return (
    <span
      className={cn(
        'label inline-flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1.5 text-[10px] tracking-[0.12em]',
        styles.pill,
      )}
    >
      <span aria-hidden="true" className={cn('size-1.5 rounded-full', styles.dot)} />
      {label}
    </span>
  )
}
