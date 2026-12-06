import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, Copy, Download, ExternalLink, PanelsTopLeft, Tag } from 'lucide-react'

import { copyToClipboard } from '@/lib/clipboard'
import type { Project } from '@/data/projects'

type MenuPoint = { x: number; y: number }

export function ProjectBrandMenu({ project }: { project: Project }) {
  const [point, setPoint] = useState<MenuPoint | null>(null)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const triggerRef = useRef<HTMLAnchorElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const openAt = useCallback((x: number, y: number) => setPoint({ x, y }), [])
  const close = useCallback((restoreFocus = false) => {
    setPoint(null)
    if (restoreFocus) requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  useEffect(() => {
    if (!point) return
    const items = menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]')
    items?.[0]?.focus()

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (!menuRef.current?.contains(target) && !triggerRef.current?.contains(target)) close()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close(true)
        return
      }
      const currentItems = [...(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])]
      const index = currentItems.indexOf(document.activeElement as HTMLElement)
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        const direction = event.key === 'ArrowDown' ? 1 : -1
        currentItems[(index + direction + currentItems.length) % currentItems.length]?.focus()
      } else if (event.key === 'Home') {
        event.preventDefault()
        currentItems[0]?.focus()
      } else if (event.key === 'End') {
        event.preventDefault()
        currentItems.at(-1)?.focus()
      } else if (event.key === 'Tab') {
        close()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [close, point])

  const brand = project.brand
  if (!brand) return null

  const copyWordmark = async () => {
    if (!brand.wordmarkSvgSrc) return
    try {
      const response = await fetch(brand.wordmarkSvgSrc)
      if (!response.ok) throw new Error('Wordmark could not be loaded')
      await copyToClipboard(await response.text())
      setCopied(true)
      setCopyError(false)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
      setCopyError(true)
      window.setTimeout(() => setCopyError(false), 2400)
    }
    close(true)
  }

  const menuWidth = Math.min(256, window.innerWidth - 16)
  const left = point ? Math.min(Math.max(8, point.x), window.innerWidth - menuWidth - 8) : 0
  const top = point ? Math.min(Math.max(8, point.y), Math.max(8, window.innerHeight - 260)) : 0
  const homeHref = project.productPage?.path ?? '/'

  return (
    <>
      <a
        ref={triggerRef}
        href={homeHref}
        aria-label={`${project.name} - Brand-Aktionen öffnen`}
        aria-haspopup="menu"
        aria-expanded={point !== null}
        className="inline-flex shrink-0 touch-manipulation items-center gap-2 rounded-full text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:gap-2.5"
        onContextMenu={(event) => {
          event.preventDefault()
          event.stopPropagation()
          openAt(event.clientX, event.clientY)
        }}
        onClick={(event) => {
          if (!window.matchMedia('(pointer: coarse)').matches) return
          event.preventDefault()
          const rect = event.currentTarget.getBoundingClientRect()
          if (point) close()
          else openAt(Math.min(rect.left + rect.width / 2, window.innerWidth - 260), Math.min(rect.bottom, window.innerHeight - 260))
        }}
        onKeyDown={(event) => {
          if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
            event.preventDefault()
            const rect = event.currentTarget.getBoundingClientRect()
            openAt(rect.left + rect.width / 2, rect.bottom)
          }
        }}
      >
        <img
          src={brand.iconSrc}
          alt=""
          width="512"
          height="512"
          className="size-10 rounded-xl object-contain sm:size-11"
          draggable={false}
          decoding="async"
        />
        <span className="text-[1.05rem] font-semibold tracking-[-0.045em]">{brand.wordmark ?? project.name}</span>
      </a>

      {point && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={`${project.name} Aktionen`}
          data-brand-menu
          className="fixed z-[80] w-[min(16rem,calc(100vw-1rem))] origin-top-left rounded-2xl border border-white/10 bg-[#19191c] p-1.5 text-white shadow-[0_18px_56px_rgba(0,0,0,0.38)] animate-in fade-in duration-150"
          style={{ left, top }}
        >
          <button
            role="menuitem"
            type="button"
            className="brand-menu-item"
            onClick={() => { window.open(brand.productUrl, '_blank', 'noopener,noreferrer'); close(true) }}
          >
            <ExternalLink size={15} aria-hidden="true" /> <span>Open New Tab</span>
          </button>

          {brand.githubUrl && (
            <a role="menuitem" href={brand.githubUrl} target="_blank" rel="noreferrer noopener" onClick={() => close(true)} className="brand-menu-item">
              <ExternalLink size={15} aria-hidden="true" /> <span>GitHub</span>
            </a>
          )}

          {brand.downloadUrl && (
            <a role="menuitem" href={brand.downloadUrl} target="_blank" rel="noreferrer noopener" onClick={() => close(true)} className="brand-menu-item">
              <Download size={15} aria-hidden="true" /> <span>Download</span>
            </a>
          )}

          {brand.releaseUrl && (
            <a role="menuitem" href={brand.releaseUrl} target="_blank" rel="noreferrer noopener" onClick={() => close(true)} className="brand-menu-item">
              <Tag size={15} aria-hidden="true" /> <span>Release Notes</span>
            </a>
          )}

          {brand.wordmarkSvgSrc && (
            <>
              <div className="my-1.5 h-px bg-white/10" />
              <button role="menuitem" type="button" className="brand-menu-item" onClick={copyWordmark}>
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />} <span>{copied ? 'Copied' : 'Copy Wordmark'}</span>
              </button>
              <a role="menuitem" href={brand.wordmarkSvgSrc} download={`${project.slug}-wordmark.svg`} onClick={() => close(true)} className="brand-menu-item">
                <Download size={15} aria-hidden="true" /> <span>Download SVG</span>
              </a>
            </>
          )}

          {brand.brandKitHref && (
            <>
              {!brand.wordmarkSvgSrc && <div className="my-1.5 h-px bg-white/10" />}
              <a role="menuitem" href={brand.brandKitHref} className="brand-menu-item">
                <PanelsTopLeft size={15} aria-hidden="true" /> <span>Brand Kit</span>
              </a>
            </>
          )}
        </div>
      )}
      <span className="sr-only" aria-live="polite">{copied ? 'Wordmark-SVG in die Zwischenablage kopiert.' : copyError ? 'Kopieren nicht möglich. Bitte SVG herunterladen.' : ''}</span>
    </>
  )
}
