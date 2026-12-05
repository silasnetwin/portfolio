import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, Copy, Download, ExternalLink, PanelsTopLeft } from 'lucide-react'

import { copyToClipboard } from '@/lib/clipboard'

const wordmarkUrl = '/images/sonabar/brand/sonabar-wordmark.svg'
const productPageUrl = 'https://portfolio.silasnet.win/sonabar/'

type MenuPoint = { x: number; y: number }

export function BrandContextMenu() {
  const [point, setPoint] = useState<MenuPoint | null>(null)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const mascotRef = useRef<HTMLAnchorElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const openAt = useCallback((x: number, y: number) => setPoint({ x, y }), [])
  const close = useCallback((restoreFocus = false) => {
    setPoint(null)
    if (restoreFocus) requestAnimationFrame(() => mascotRef.current?.focus())
  }, [])

  useEffect(() => {
    if (!point) return
    const items = menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]')
    items?.[0]?.focus()

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (!menuRef.current?.contains(target) && !mascotRef.current?.contains(target)) close()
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

  const copyWordmark = async () => {
    try {
      const response = await fetch(wordmarkUrl)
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
  const top = point ? Math.min(Math.max(8, point.y), Math.max(8, window.innerHeight - 208)) : 0

  return (
    <>
      <a
        ref={mascotRef}
        href="/sonabar/"
        aria-label="SonaBar – Brand-Aktionen öffnen"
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
          else openAt(Math.min(rect.left + rect.width / 2, window.innerWidth - 260), Math.min(rect.bottom, window.innerHeight - 216))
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
          src="/images/sonabar/brand/mascot-icon.png"
          alt=""
          width="512"
          height="512"
          className="size-10 object-contain sm:size-11"
          draggable={false}
          decoding="async"
        />
        <span className="text-[1.05rem] font-semibold tracking-[-0.045em]">SonaBar</span>
      </a>

      {point && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="SonaBar Brand-Aktionen"
          data-brand-menu
          className="fixed z-[80] w-[min(16rem,calc(100vw-1rem))] origin-top-left rounded-2xl border border-white/10 bg-[#19191c] p-1.5 text-white shadow-[0_18px_56px_rgba(0,0,0,0.38)] animate-in fade-in duration-150"
          style={{ left, top }}
        >
          <button role="menuitem" type="button" className="brand-menu-item" onClick={() => { window.open(productPageUrl, '_blank', 'noopener,noreferrer'); close(true) }}>
            <ExternalLink size={15} aria-hidden="true" /> <span>Open New Tab</span>
          </button>
          <button role="menuitem" type="button" className="brand-menu-item" onClick={copyWordmark}>
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />} <span>{copied ? 'Copied' : 'Copy Wordmark'}</span>
          </button>
          <a role="menuitem" href={wordmarkUrl} download="sonabar-wordmark.svg" onClick={() => close(true)} className="brand-menu-item">
            <Download size={15} aria-hidden="true" /> <span>Download SVG</span>
          </a>
          <div className="my-1.5 h-px bg-white/10" />
          <a role="menuitem" href="/sonabar/brand/" className="brand-menu-item">
            <PanelsTopLeft size={15} aria-hidden="true" /> <span>Brand Kit</span>
          </a>
        </div>
      )}
      <span className="sr-only" aria-live="polite">{copied ? 'Wordmark-SVG in die Zwischenablage kopiert.' : copyError ? 'Kopieren nicht möglich. Bitte SVG herunterladen.' : ''}</span>
    </>
  )
}
