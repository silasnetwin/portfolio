import { useId } from 'react'

import type { ArtPattern, ArtTone } from '@/data/projects'
import { cn } from '@/lib/cn'

const tones: Record<
  ArtTone,
  { base: string; line: string; accent: string; label: string; dot: string }
> = {
  ink: {
    base: 'bg-night text-cream',
    line: 'text-cream',
    accent: 'fill-lime',
    label: 'text-cream/55',
    dot: 'bg-lime',
  },
  sand: {
    base: 'bg-sand text-ink',
    line: 'text-ink',
    accent: 'fill-ink',
    label: 'text-ink/55',
    dot: 'bg-ink',
  },
  sage: {
    base: 'bg-sage text-ink',
    line: 'text-ink',
    accent: 'fill-ink',
    label: 'text-ink/55',
    dot: 'bg-ink',
  },
  sky: {
    base: 'bg-sky text-ink',
    line: 'text-ink',
    accent: 'fill-ink',
    label: 'text-ink/55',
    dot: 'bg-ink',
  },
  clay: {
    base: 'bg-clay text-ink',
    line: 'text-ink',
    accent: 'fill-ink',
    label: 'text-ink/55',
    dot: 'bg-ink',
  },
}

const patterns: Record<ArtPattern, { overlay: string; svg: string }> = {
  grid: {
    overlay: 'text-[rgb(22_19_14/0.10)]',
    svg: 'grid',
  },
  contour: { overlay: 'text-[rgb(22_19_14/0.16)]', svg: 'contour' },
  stripes: { overlay: 'text-[rgb(22_19_14/0.12)]', svg: 'stripes' },
  arcs: { overlay: 'text-[rgb(22_19_14/0.15)]', svg: 'arcs' },
  bars: { overlay: 'text-[rgb(247_243_234/0.16)]', svg: 'bars' },
}

function Pattern({ pattern, id, accent }: { pattern: ArtPattern; id: string; accent: string }) {
  if (pattern === 'grid') {
    return (
      <svg className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={id} width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0H0V36" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="0" cy="0" r="1.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    )
  }

  if (pattern === 'stripes') {
    return (
      <svg className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern
            id={id}
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(36)"
          >
            <line x1="0" y1="0" x2="0" y2="18" stroke="currentColor" strokeWidth="1.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    )
  }

  if (pattern === 'contour') {
    return (
      <svg
        className="h-full w-full"
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(-14 200 130)">
          {[72, 112, 152, 192, 232].map((rx, index) => (
            <ellipse
              key={rx}
              cx="200"
              cy="130"
              rx={rx}
              ry={rx * 0.46}
              opacity={0.5 + index * 0.1}
            />
          ))}
        </g>
      </svg>
    )
  }

  if (pattern === 'arcs') {
    return (
      <svg
        className="h-full w-full"
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="330" cy="52" r="70" />
          <circle cx="330" cy="52" r="126" />
          <circle cx="330" cy="52" r="182" />
          <circle cx="330" cy="52" r="238" />
          <path d="M0 188H400" strokeDasharray="2 6" opacity="0.6" />
        </g>
      </svg>
    )
  }

  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <g fill="currentColor">
        {[18, 34, 58, 44, 76, 96, 68, 110, 84, 128, 96, 142, 112, 156, 122, 164].map(
          (height, index) => (
            <rect
              key={`${height}-${index}`}
              x={16 + index * 24}
              y={252 - height}
              width="10"
              height={height}
              rx="2"
              opacity={index % 3 === 0 ? 0.42 : 0.24}
            />
          ),
        )}
        <rect className={accent} x={16 + 11 * 24} y={252 - 142} width="10" height="142" rx="2" />
      </g>
    </svg>
  )
}

interface ProjectArtProps {
  initials: string
  caption: string
  tone: ArtTone
  pattern: ArtPattern
  className?: string
}

/**
 * Generated project artwork. No fake screenshots and no invented product UI:
 * each panel is a typographic index card with a distinct geometric texture.
 */
export function ProjectArt({ initials, caption, tone, pattern, className }: ProjectArtProps) {
  const id = useId().replace(/[:]/g, '')
  const style = tones[tone]
  const overlay = patterns[pattern]

  return (
    <div
      className={cn('relative isolate overflow-hidden', style.base, className)}
      aria-hidden="true"
    >
      <div
        className={cn(
          'absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025]',
          overlay.overlay,
        )}
      >
        <Pattern pattern={pattern} id={`p-${id}`} accent={style.accent} />
      </div>

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <div className={cn('label flex items-center justify-between gap-4', style.label)}>
          <span>S9K / {caption}</span>
          <span className={cn('size-1.5 rounded-full', style.dot)} />
        </div>
        <div className="flex items-end justify-between gap-4">
          <span className="text-[clamp(2.8rem,6vw,4.6rem)] leading-[0.8] font-medium tracking-[-0.07em]">
            {initials}
          </span>
          <span className={cn('label hidden text-right text-[10px] sm:block', style.label)}>
            Index
            <br />
            {caption.split(' / ')[1] ?? '01'}
          </span>
        </div>
      </div>
    </div>
  )
}
