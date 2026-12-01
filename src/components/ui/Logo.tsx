import { cn } from '@/lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('block', className)}
    >
      <path
        d="M42 17.5H25.5C21.3579 17.5 18 20.8579 18 25C18 29.1421 21.3579 32.5 25.5 32.5H38.5C42.6421 32.5 46 35.8579 46 40C46 44.1421 42.6421 47.5 38.5 47.5H22"
        stroke="currentColor"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="54.5" r="2.7" fill="currentColor" />
    </svg>
  )
}
