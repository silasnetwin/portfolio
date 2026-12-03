import { cn } from '@/lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <>
      <img
        src="/logo-light.png"
        alt=""
        aria-hidden="true"
        width={64}
        height={64}
        className={cn('block dark:hidden', className)}
        draggable={false}
      />
      <img
        src="/logo-dark.png"
        alt=""
        aria-hidden="true"
        width={64}
        height={64}
        className={cn('hidden dark:block', className)}
        draggable={false}
      />
    </>
  )
}
