import { useState } from 'react'
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, Check, Copy, ExternalLink } from 'lucide-react'

import { copyToClipboard } from '@/lib/clipboard'
import { BrandContextMenu } from '@/components/sonabar/BrandContextMenu'

const mascot = '/images/sonabar/brand/mascot.png'
const mascotIcon = '/images/sonabar/brand/mascot-icon.png'
const mark = '/images/sonabar/brand/sonabar-logo.svg'
const wordmark = '/images/sonabar/brand/sonabar-wordmark.svg'

const colors = [
  { name: 'Primary brand · dark accent', hex: '#73B9B0', note: 'Dark theme accent and action color' },
  { name: 'Secondary brand · light accent', hex: '#287B76', note: 'Light theme accent and action color' },
  { name: 'Accent · logo glyph', hex: '#F7F5F1', note: 'Official waveform mark foreground' },
  { name: 'Background', hex: '#141416', note: 'Dark theme app background' },
  { name: 'Surface', hex: '#1C1C1F', note: 'Dark theme window surface' },
  { name: 'Text', hex: '#202020', note: 'Light theme primary text' },
  { name: 'Muted text', hex: '#666666', note: 'Light theme secondary text' },
]

type BrandAsset = {
  title: string
  type: string
  dimensions: string
  src: string
  preview: 'logo' | 'wordmark' | 'icon' | 'mascot'
  description: string
}

const assets: BrandAsset[] = [
  // Temporarily hidden; keep these asset definitions available for a later brand-kit pass.
  // { title: 'Primary Logo', type: 'Official SVG', dimensions: '1024 × 1024', src: mark, preview: 'logo' as const, description: 'Official waveform mark on its dark plum surface.' },
  // { title: 'Wordmark lockup', type: 'SVG · derived lockup', dimensions: '560 × 112', src: wordmark, preview: 'wordmark' as const, description: 'The official waveform mark paired with a SonaBar text lockup.' },
  // { title: 'App Icon', type: 'PNG · mascot artwork', dimensions: '512 × 512', src: mascotIcon, preview: 'icon' as const, description: 'Transparent app-icon artwork from the supplied mascot.' },
  { title: 'Mascot', type: 'PNG · transparent', dimensions: '1254 × 1254', src: mascot, preview: 'mascot' as const, description: 'The supplied cyan audio-blob mascot artwork.' },
]

function BrandHeader() {
  return (
    <header className="border-b border-line">
      <div className="shell-wide flex min-h-[4.75rem] flex-wrap items-center justify-between gap-4 py-3">
        <BrandContextMenu />
        <nav aria-label="Brand Kit Navigation" className="order-3 flex w-full items-center gap-x-5 gap-y-2 overflow-x-auto text-sm text-muted sm:order-none sm:w-auto sm:gap-6">
          <a className="whitespace-nowrap transition-colors hover:text-ink" href="#logos">Logos</a>
          <a className="whitespace-nowrap transition-colors hover:text-ink" href="#colors">Colors</a>
          <a className="whitespace-nowrap transition-colors hover:text-ink" href="#typography">Typography</a>
          <a className="whitespace-nowrap transition-colors hover:text-ink" href="#mascot">Mascot</a>
        </nav>
        <a href="/sonabar/" className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-muted">
          <ArrowLeft size={15} aria-hidden="true" /> <span className="hidden sm:inline">Zur SonaBar-Seite</span><span className="sm:hidden">Zurück</span>
        </a>
      </div>
    </header>
  )
}

function CopyColor({ hex }: { hex: string }) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)
  const handleCopy = async () => {
    try {
      await copyToClipboard(hex)
      setCopied(true)
      setFailed(false)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
      setFailed(true)
      window.setTimeout(() => setFailed(false), 2000)
    }
  }
  return (
    <button type="button" onClick={handleCopy} aria-label={`${hex} kopieren`} aria-live="polite" className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg px-2 text-left font-mono text-xs text-muted transition-colors hover:bg-surface-alt hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      {copied ? 'Copied' : failed ? 'Clipboard unavailable' : hex}
    </button>
  )
}

function AssetPreview({ kind }: { kind: BrandAsset['preview'] }) {
  if (kind === 'wordmark') return <img src={wordmark} alt="SonaBar Wordmark Lockup" className="h-16 max-w-full object-contain dark:invert" />
  if (kind === 'mascot') return <img src={mascot} alt="SonaBar-Maskottchen, transparentes cyanblaues Audio-Blob-Artwork" width="1254" height="1254" className="h-full max-h-52 w-full object-contain" />
  if (kind === 'icon') return <img src={mascotIcon} alt="SonaBar Mascot App Icon artwork" width="512" height="512" className="size-32 object-contain" />
  return <img src={mark} alt="SonaBar Primary Logo" width="160" height="160" className="size-32 rounded-[1.5rem] object-cover" />
}

export function SonaBarBrandPage() {
  const [copyStatus, setCopyStatus] = useState('')
  const copySvg = async () => {
    try {
      const response = await fetch(wordmark)
      if (!response.ok) throw new Error('Wordmark could not be loaded')
      await copyToClipboard(await response.text())
      setCopyStatus('Wordmark-SVG kopiert')
      window.setTimeout(() => setCopyStatus(''), 1800)
    } catch {
      setCopyStatus('Zwischenablage nicht verfügbar')
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink">
      <BrandHeader />
      <main id="main-content">
        <section className="shell-wide grid items-center gap-10 py-12 sm:py-16 lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 lg:py-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-6 inline-flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[0.72rem] text-muted">
                <span className="size-1.5 rounded-full bg-[#287B76]" />
                Brand resources · 2026
              </span>
            </p>
            <h1 className="h1 max-w-[10ch]">SonaBar<br />Brand Kit</h1>
            <p className="body-lg mt-6 max-w-xl">The visual identity behind SonaBar.</p>
            <p className="mt-5 max-w-lg text-sm leading-7 text-muted">Eine Stimme mit Gesicht. Entdecke das Maskottchen und die visuellen Grundlagen der SonaBar-Marke.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#logos" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-on-ink transition-opacity hover:opacity-85">
                Mascot artwork ansehen <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={mascot} download="sonabar-mascot.png" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-alt">
                <ArrowDownToLine size={15} aria-hidden="true" /> PNG laden
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-5">
              <div><p className="label mb-1">Mascot</p><p className="text-sm text-muted">Transparent PNG</p></div>
              <div><p className="label mb-1">Format</p><p className="text-sm text-muted">1254 × 1254</p></div>
              <div><p className="label mb-1">Status</p><p className="text-sm text-muted">Official artwork</p></div>
            </div>
          </div>

          <div className="relative flex min-h-[22rem] flex-col overflow-hidden rounded-[2rem] bg-[#101012] p-5 text-white sm:min-h-[30rem] sm:p-8 lg:min-h-[34rem]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(115,185,176,0.22),transparent_34%),radial-gradient(circle_at_70%_75%,rgba(74,35,56,0.28),transparent_30%)]" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-5 rounded-[1.5rem] border border-white/10 sm:inset-7" aria-hidden="true" />
            <div className="pointer-events-none absolute left-1/2 top-[48%] aspect-square w-[min(74%,20rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute left-1/2 top-[48%] aspect-square w-[min(56%,15rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute left-1/2 top-[48%] aspect-square w-[min(38%,10.5rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" aria-hidden="true" />
            <div className="relative z-10 flex items-center justify-between gap-4 text-[0.68rem] uppercase tracking-[0.16em] text-white/55">
              <span>SonaBar character</span>
              <span className="rounded-full border border-white/15 px-2.5 py-1">SB / 001</span>
            </div>
            <div className="relative flex flex-1 items-center justify-center py-6">
              <img src={mascot} alt="SonaBar-Maskottchen, cyanblaues Audio-Blob-Artwork" width="1254" height="1254" className="relative z-10 max-h-[20rem] w-[min(76%,20rem)] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:max-h-[24rem]" />
            </div>
            <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-4">
              <div>
                <p className="text-sm font-medium">The SonaBar mascot</p>
                <p className="mt-1 text-xs text-white/55">A friendly audio blob for local speech-to-text.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-white/8 px-3 py-1.5 font-mono text-[0.65rem] text-white/70">PNG</span>
                <span className="rounded-full bg-white/8 px-3 py-1.5 font-mono text-[0.65rem] text-white/70">Transparent</span>
              </div>
            </div>
          </div>
        </section>

        <section id="logos" className="border-t border-line py-16 sm:py-24">
          <div className="shell-wide">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div><p className="eyebrow mb-3">01 / Brand asset</p><h2 className="h2">Made to be remembered.</h2></div>
              <p className="max-w-md text-sm leading-6 text-muted">Vorläufig zeigen wir hier nur das Maskottchen. Die bisherigen Logo- und App-Icon-Karten sind auskommentiert und bleiben für später erhalten.</p>
            </div>
            <div className="grid max-w-4xl gap-4 sm:grid-cols-2">
              {assets.map((asset) => (
                <article key={asset.title} className="group flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-line bg-surface transition-colors hover:border-line-strong">
                  <div className="flex h-64 items-center justify-center overflow-hidden bg-surface-alt p-6 sm:h-72 sm:p-8">
                    <AssetPreview kind={asset.preview} />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-medium tracking-[-0.03em]">{asset.title}</h3>
                    <p className="mt-1 text-xs text-muted">{asset.type} · {asset.dimensions}</p>
                    <p className="mt-3 flex-1 text-sm leading-6 text-muted">{asset.description}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a href={asset.src} download className="inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-on-ink transition-opacity hover:opacity-85">
                        <ArrowDownToLine size={15} aria-hidden="true" /> Download
                      </a>
                      {asset.preview === 'wordmark' && <button type="button" onClick={copySvg} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-alt"><Copy size={14} aria-hidden="true" /> Copy SVG</button>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-muted">{copyStatus}</p>
          </div>
        </section>

        <section id="colors" className="border-t border-line py-16 sm:py-24">
          <div className="shell-wide">
            <div className="mb-10 grid gap-4 md:grid-cols-[1fr_0.8fr] md:items-end"><div><p className="eyebrow mb-3">02 / Color system</p><h2 className="h2">A calm signal.</h2></div><p className="body max-w-xl">Die Werte stammen aus SonaBars tatsächlicher WPF-Palette und dem vorhandenen Logo-SVG. Beide Theme-Akzente sind separat ausgewiesen.</p></div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {colors.map((color) => (
                <article key={color.name} className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <div className="h-28 border-b border-line" style={{ backgroundColor: color.hex }} aria-label={`${color.name}: ${color.hex}`} />
                  <div className="p-4"><h3 className="text-sm font-medium">{color.name}</h3><p className="mt-1 text-xs text-muted">{color.note}</p><CopyColor hex={color.hex} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="typography" className="border-t border-line py-16 sm:py-24">
          <div className="shell-wide">
            <div className="mb-10"><p className="eyebrow mb-3">03 / Type system</p><h2 className="h2">Typography</h2><p className="body mt-4 max-w-2xl">Die Desktop-App verwendet die native Windows-Schriftfamilie. Die Portfolio-Webseite nutzt davon unabhängig Outfit.</p></div>
            <div className="divide-y divide-line border-y border-line">
              {[
                { label: 'Display', font: 'Segoe UI Variable Text', sample: 'Deine Stimme. Lokal als Text.', size: 'text-3xl sm:text-5xl font-semibold tracking-[-0.05em]' },
                { label: 'Headings', font: 'Segoe UI Variable Text', sample: 'Ruhig. Klar. Direkt.', size: 'text-2xl font-semibold tracking-[-0.04em]' },
                { label: 'Body', font: 'Segoe UI Variable Text', sample: 'Sprechen, einfügen und weiterarbeiten – lokal auf deinem Gerät.', size: 'text-base leading-relaxed' },
                { label: 'UI', font: 'Segoe UI Variable Text · 13 px base', sample: 'Einstellungen  ·  Diktat starten', size: 'text-sm' },
              ].map((type) => <div key={type.label} className="grid gap-3 py-6 md:grid-cols-[10rem_1fr] md:items-center"><div><p className="label">{type.label}</p><p className="mt-1 text-xs text-muted">{type.font}</p></div><p className={type.size} style={{ fontFamily: 'Segoe UI Variable Text, Segoe UI, sans-serif' }}>{type.sample}</p></div>)}
            </div>
          </div>
        </section>

        <section id="mascot" className="border-t border-line py-16 sm:py-24">
          <div className="shell-wide">
            <div className="mb-10"><p className="eyebrow mb-3">04 / Mascot</p><h2 className="h2">Eine Stimme mit Gesicht.</h2><p className="body mt-4 max-w-2xl">Das gelieferte Maskottchen ist ein transparentes PNG. Weitere Asset-Karten sind vorläufig auskommentiert; zusätzliche Expressions und Animationen liegen noch nicht vor.</p></div>
            <div className="grid max-w-3xl gap-4 md:grid-cols-2">
              <article className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-8">
                <div className="mb-6 flex h-56 items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_50%_35%,rgba(115,185,176,0.18),transparent_45%),linear-gradient(180deg,var(--color-surface-alt),var(--color-surface))] p-5">
                  <img src={mascot} alt="SonaBar-Maskottchen auf transparentem Hintergrund" width="1254" height="1254" className="h-full w-full object-contain" />
                </div>
                <p className="label">Source artwork</p>
                <h3 className="mt-2 text-lg font-medium">Transparent PNG · 1254 × 1254</h3>
                <p className="mt-3 text-sm leading-6 text-muted">Die freigegebene Originalgrafik mit transparentem Hintergrund. Ideal für Präsentationen, Social-Assets und die Produktdarstellung.</p>
                <a href={mascot} download="sonabar-mascot.png" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"><ArrowDownToLine size={15} aria-hidden="true" /> Transparentes PNG laden</a>
              </article>
              <article className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-8">
                <p className="label">Character notes</p>
                <h3 className="mt-2 text-lg font-medium">Friendly, local, voice-first.</h3>
                <p className="mt-3 text-sm leading-6 text-muted">Das Maskottchen gibt SonaBar ein warmes Gesicht: rund, ruhig und klar mit einer subtilen Audio-Referenz. Es passt zur Idee einer privaten, lokalen Windows-Diktier-App.</p>
                <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                  <div className="flex items-center justify-between gap-4"><dt className="text-muted">Format</dt><dd className="font-medium text-ink">PNG · transparent</dd></div>
                  <div className="flex items-center justify-between gap-4"><dt className="text-muted">Canvas</dt><dd className="font-medium text-ink">1254 × 1254</dd></div>
                  <div className="flex items-center justify-between gap-4"><dt className="text-muted">Use</dt><dd className="font-medium text-ink">Brand kit / product</dd></div>
                </dl>
                {/* Temporarily hidden; retain the derived mascot-icon card for later:
                <p className="label">App-icon artwork</p><h3 className="mt-2 text-lg font-medium">Transparent PNG · 512 × 512</h3><p className="mt-3 text-sm leading-6 text-muted">Größenoptimierter Export derselben gelieferten Figur, ohne zusätzliche Zeichnung oder Hintergrundfläche.</p>
                <a href={mascotIcon} download="sonabar-mascot-icon.png" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"><ArrowDownToLine size={15} aria-hidden="true" /> Icon-Artwork laden</a>
                */}
              </article>
            </div>
          </div>
        </section>

        <section id="usage" className="border-t border-line py-16 sm:py-24">
          <div className="shell-wide">
            <div className="mb-10"><p className="eyebrow mb-3">05 / Usage</p><h2 className="h2">Ein paar klare Regeln.</h2></div>
            <div className="grid gap-10 md:grid-cols-2">
              <div><h3 className="mb-4 text-lg font-medium">Do</h3><ul className="space-y-3 text-sm leading-6 text-muted"><li>✓ Originalproportionen und Transparenz beibehalten.</li><li>✓ Logo auf ruhigen, kontrastreichen Flächen platzieren.</li><li>✓ Rund um das Logo mindestens die Breite eines kleinen Waveform-Balkens freilassen.</li><li>✓ Als Web-Richtwert: Mark ≥ 24 px, Wordmark ≥ 140 px, Mascot ≥ 96 px.</li><li>✓ Mascot-PNG für größere Darstellungen nutzen; vor Icon-Einsatz kleine Größen prüfen.</li></ul><p className="mt-3 text-xs leading-5 text-muted">Die Mindestgrößen sind vorsichtige Web-Empfehlungen, keine Vorgaben aus dem Desktop-Repository.</p></div>
              <div><h3 className="mb-4 text-lg font-medium">Don’t</h3><ul className="space-y-3 text-sm leading-6 text-muted"><li>× Waveform oder Figur nicht strecken, umfärben oder beschneiden.</li><li>× Keine Effekte, Konturen oder zusätzlichen Gesichtsdetails ergänzen.</li><li>× Keine nicht vorhandenen Expressions oder Icon-Varianten darstellen.</li></ul></div>
            </div>
            <p className="mt-8 border-t border-line pt-5 text-sm leading-6 text-muted">Hintergrundnutzung: die Logo-SVG enthält ihren eigenen dunklen Hintergrund; die separate Mark-Datei aus dem Desktop-Repository ist transparent. Für das Maskottchen eignet sich ein ruhiger heller oder dunkler Flächenton.</p>
          </div>
        </section>

        <section id="downloads" className="border-t border-line py-16 sm:py-24">
          <div className="shell-wide rounded-[2rem] bg-dark px-7 py-9 text-white sm:px-10 sm:py-12 lg:flex lg:items-end lg:justify-between lg:gap-10">
            <div><p className="mb-3 text-sm text-white/55">06 / Downloads</p><h2 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Mascot download</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/65">Vorläufig ist nur das transparente Maskottchen zum Download freigeschaltet. Die anderen Asset-Links bleiben auskommentiert.</p></div>
            <div className="mt-7 flex flex-wrap gap-3 lg:mt-0">
              {assets.map((asset) => <a key={asset.title} href={asset.src} download className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"><ArrowDownToLine size={15} aria-hidden="true" />{asset.title}</a>)}
              {/* Temporarily hidden; retain the derived mascot-icon download for later: */}
              {/* <a href={mascotIcon} download="sonabar-mascot-icon.png" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"><ArrowDownToLine size={15} aria-hidden="true" />Mascot icon artwork</a> */}
              {/* Temporarily hidden and retained for later: logo, wordmark, and existing app-icon downloads. */}
            </div>
          </div>
        </section>
      </main>
      <footer className="shell-wide flex flex-wrap items-center justify-between gap-4 border-t border-line py-7 text-sm text-muted">
        <a href="/sonabar/" className="inline-flex items-center gap-2 transition-colors hover:text-ink"><ArrowLeft size={15} aria-hidden="true" /> SonaBar Projektseite</a>
        <a href="https://github.com/silasnetwin/SonaBar" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 transition-colors hover:text-ink">Source assets <ExternalLink size={14} aria-hidden="true" /></a>
      </footer>
    </div>
  )
}
