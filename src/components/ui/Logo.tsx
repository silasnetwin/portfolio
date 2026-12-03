import { cn } from '@/lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/logo.png"
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      className={cn('block rounded-md', className)}
      draggable={false}
    />
  )
}
