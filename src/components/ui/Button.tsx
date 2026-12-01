import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'lime' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

type BaseProps = {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  className?: string
  children: ReactNode
}

type ButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof BaseProps> & { href?: undefined }
type LinkProps = BaseProps & Omit<ComponentPropsWithoutRef<'a'>, keyof BaseProps> & { href: string }

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:bg-ink/85',
  secondary: 'border border-ink/20 bg-transparent text-ink hover:border-ink/45 hover:bg-ink/[0.04]',
  lime: 'bg-lime text-ink hover:bg-lime-deep',
  ghost: 'bg-transparent text-ink hover:bg-ink/[0.05]',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 gap-1.5 px-4 text-[13px]',
  md: 'h-11 gap-2 px-5 text-sm',
  lg: 'h-12 gap-2 px-6 text-[15px]',
}

export function Button(props: ButtonProps | LinkProps) {
  const { variant = 'primary', size = 'md', icon, className, children, ...rest } = props

  const classes = cn(
    'inline-flex shrink-0 items-center justify-center rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px',
    variants[variant],
    sizes[size],
    className,
  )

  if ('href' in props && props.href !== undefined) {
    return (
      <a href={props.href} className={classes} {...(rest as ComponentPropsWithoutRef<'a'>)}>
        <span>{children}</span>
        {icon ? <span className="shrink-0">{icon}</span> : null}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...(rest as ComponentPropsWithoutRef<'button'>)}>
      <span>{children}</span>
      {icon ? <span className="shrink-0">{icon}</span> : null}
    </button>
  )
}
