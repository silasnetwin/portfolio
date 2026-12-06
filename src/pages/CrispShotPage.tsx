import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

const downloadUrl = 'https://github.com/silasnetwin/CrispShot/releases/download/v1.0.0/CrispShot.exe'
const repoUrl = 'https://github.com/silasnetwin/CrispShot'
const releaseUrl = 'https://github.com/silasnetwin/CrispShot/releases/tag/v1.0.0'

const features = [
  {
    eyebrow: 'Capture',
    title: 'Präzise auswählen. Sofort erfassen.',
    description:
      'Rechteck-Auswahl mit acht Resize-Handles, Freiform-Auswahl mit transparentem PNG-Export, Fensterauswahl mit korrekten Grenzen und Vollbild-Capture — auch auf mehreren Monitoren.',
    points: ['Bereich, Fenster oder Vollbild', 'Freiform-Auswahl mit transparentem PNG', 'Mehrere Monitore & gemischte DPI'],
    image: { src: '/images/crispshot/screenshots/crispshot-editor.png', alt: 'CrispShot Auswahl- und Editor-Ansicht', width: 1400, height: 820 },
  },
  {
    eyebrow: 'Annotate',
    title: 'Markieren, ohne umzuschalten.',
    description:
      'Freihand-Stift, Pfeile, Rechtecke, Pixelate für sensible Stellen und editierbare Text-Annotationen. Vier Farben, drei Strichstärken und Undo halten den Editor kompakt.',
    points: ['Stift, Pfeil, Rechteck, Pixelate, Text', 'Vier Farben, drei Strichstärken', 'Undo für schnelle Korrekturen'],
    image: { src: '/images/crispshot/screenshots/crispshot-annotation.png', alt: 'CrispShot Editor-Overlay mit Annotation-Werkzeugleiste (Demo-Modus)', width: 1400, height: 820 },
  },
  {
    eyebrow: 'OCR',
    title: 'Text erkennen. Lokal.',
    description:
      'CrispShot nutzt Windows.Media.Ocr, um Text direkt im Auswahlbereich zu erkennen und in die Zwischenablage zu kopieren — ohne Cloud-Dienst.',
    points: ['Offline über Windows.Media.Ocr', 'Ergebnis direkt in der Zwischenablage', 'Kein Konto, kein externer Dienst'],
    image: { src: '/images/crispshot/screenshots/crispshot-ocr.png', alt: 'CrispShot Editor-Overlay mit OCR-Auswahl (Demo-Modus)', width: 1400, height: 820 },
  },
  {
    eyebrow: 'Workflow',
    title: 'Im Tray bereit, wenn du es bist.',
    description:
      'Win + Shift + S, Instant-QuickCopy, Enter zum Kopieren, Strg + S zum Speichern als PNG. Konfigurierbarer Speicherordner, optionaler Windows-Start und Tray-Integration.',
    points: ['Globaler Hotkey Win + Shift + S', 'QuickCopy, Kopieren, PNG speichern', 'Tray, Autostart, konfigurierbarer Ordner'],
    image: { src: '/images/crispshot/screenshots/crispshot-workflow.png', alt: 'CrispShot Editor-Overlay im Workflow (Demo-Modus)', width: 1400, height: 820 },
  },
]

export function CrispShotPage() {
  const project = projects.find((p) => p.slug === 'crispshot')
  if (!project?.productPage) return null

  return (
    <>
      <Header projectSlug="crispshot" />
      <main id="main-content">
        <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(99,102,241,0.10),transparent_70%),linear-gradient(180deg,var(--color-bg)_0%,var(--color-surface-alt)_100%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(99,102,241,0.16),transparent_70%),linear-gradient(180deg,var(--color-bg)_0%,#101012_100%)]" />
          <div className="shell-wide">
            <Reveal>
              <a
                href="/"
                className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft size={15} aria-hidden="true" /> Zurück
              </a>
            </Reveal>

            <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-16">
              <Reveal>
                <div>
                  <div className="mb-6 flex flex-wrap items-center gap-3">
                    <p className="eyebrow">Windows Utility</p>
                    <span className="inline-flex items-center rounded-full border border-line bg-surface/70 px-3 py-1 text-[0.72rem] font-medium tracking-[0.01em] text-muted">
                      v1.0.0
                    </span>
                  </div>

                  <h1 className="max-w-[9ch] text-[clamp(3rem,7vw,5.6rem)] leading-[0.92] font-[550] tracking-[-0.055em] text-ink">
                    Screenshots.
                    <span className="block text-muted">Refined.</span>
                  </h1>

                  <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
                    CrispShot ist ein schnelles, natives Screenshot-Tool für Windows. Erfassen, markieren, Text lokal erkennen — und direkt zurück in den Workflow.
                  </p>

                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <a
                      href={downloadUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-on-ink transition-all hover:opacity-90"
                    >
                      <Download size={16} aria-hidden="true" />
                      Download für Windows
                    </a>
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
                    >
                      View on GitHub <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] text-soft">
                    <span className="inline-flex items-center gap-2"><span className="size-1 rounded-full bg-ink/25" aria-hidden="true" />Windows 10/11</span>
                    <span className="inline-flex items-center gap-2"><span className="size-1 rounded-full bg-ink/25" aria-hidden="true" />v1.0.0</span>
                    <span className="inline-flex items-center gap-2"><span className="size-1 rounded-full bg-ink/25" aria-hidden="true" />MIT License</span>
                    <span className="inline-flex items-center gap-2"><span className="size-1 rounded-full bg-ink/25" aria-hidden="true" />~20 MB RAM</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
                  <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.18),transparent_62%)] blur-2xl dark:bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.28),transparent_62%)]" />
                  <div className="media-frame p-2 sm:p-3 shadow-[0_24px_80px_rgba(23,23,25,0.10)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
                    <img
                      src="/images/crispshot/screenshots/crispshot-editor.png"
                      alt="CrispShot Editor-Overlay mit Auswahl und Werkzeugleiste"
                      width={1400}
                      height={820}
                      className="w-full rounded-[1rem]"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                    />
                  </div>
                  <p className="mt-4 text-center text-xs text-soft">Echte CrispShot-UI (Demo-Modus, echte Overlay-/Editor-Komponenten) · Windows 10/11</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-surface/40">
          <div className="shell-wide py-5">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted sm:justify-between">
              <span className="font-medium text-ink">Gebaut für den schnellen Screenshot-Workflow.</span>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                <span>Capture</span>
                <span className="text-line-strong" aria-hidden="true">/</span>
                <span>Annotate</span>
                <span className="text-line-strong" aria-hidden="true">/</span>
                <span>OCR</span>
                <span className="text-line-strong" aria-hidden="true">/</span>
                <span>QuickCopy</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-28 lg:py-32">
          <div className="shell-wide">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">Warum CrispShot</p>
                <h2 className="h2 max-w-[14ch]">Weniger Reibung. Mehr Klarheit.</h2>
                <p className="body mt-6 max-w-xl">
                  CrispShot reduziert den Screenshot-Workflow auf das Wesentliche: erfassen, markieren, teilen. Nativ für Windows, lokal und ohne unnötigen Ballast.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                { title: 'Schnell', text: 'Globaler Hotkey, direkte Auswahl und ein Workflow, der dich nicht aus der Arbeit reißt.' },
                { title: 'Lokal', text: 'OCR läuft über Windows.Media.Ocr auf deinem Gerät. Kein Cloud-Dienst, kein Konto nötig.' },
                { title: 'Leichtgewichtig', text: 'Native Windows-App mit minimalem Idle-Speicherbedarf (ca. 15–25 MB laut Entwicklungs-Messungen).' },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.04}>
                  <div className="h-full rounded-[1.5rem] border border-line bg-surface p-7 sm:p-8">
                    <p className="label mb-5">0{i + 1}</p>
                    <h3 className="text-xl font-[550] tracking-[-0.02em] text-ink">{item.title}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {features.map((feature, i) => (
          <section key={feature.eyebrow} className="border-t border-line py-20 sm:py-28 lg:py-32">
            <div className="shell-wide">
              <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-14">
                <Reveal>
                  <div>
                    <p className="eyebrow mb-3">{feature.eyebrow}</p>
                    <h2 className="h2 max-w-[12ch]">{feature.title}</h2>
                    <p className="body mt-6 max-w-xl">{feature.description}</p>
                    <ul className="mt-8 space-y-3">
                      {feature.points.map((point, idx) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-alt text-[0.7rem] font-medium text-soft">{i + 1}.{idx + 1}</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  <div className="media-frame p-2 sm:p-3">
                    <img
                      src={feature.image.src}
                      alt={feature.image.alt}
                      width={feature.image.width}
                      height={feature.image.height}
                      className="w-full rounded-[1rem]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        ))}

        <section className="border-t border-line py-20 sm:py-28 lg:py-32">
          <div className="shell-wide">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
              <Reveal>
                <div>
                  <p className="eyebrow mb-3">Details</p>
                  <h2 className="h2 max-w-[10ch]">Kurz und klar.</h2>
                  <p className="body mt-6 max-w-xl">
                    CrispShot ist ein eigenständiges Windows-Tool mit Fokus auf Geschwindigkeit und lokale Verarbeitung. Die Anwendung wird aktuell als Windows-Executable verteilt.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <dl className="divide-y divide-line border-y border-line">
                  {[
                    { label: 'Plattform', value: 'Windows 10/11' },
                    { label: 'Version', value: 'v1.0.0' },
                    { label: 'Lizenz', value: 'MIT' },
                    { label: 'Technik', value: 'C# / .NET 10 / Windows Forms' },
                    { label: 'APIs', value: 'Win32 API, WinRT, Windows.Media.Ocr' },
                    { label: 'Verteilung', value: 'Windows Executable (.exe)' },
                  ].map((fact) => (
                    <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6">
                      <dt className="text-sm font-medium text-soft">{fact.label}</dt>
                      <dd className="text-sm font-medium text-ink">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-28 lg:pb-32">
          <div className="shell-wide">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] bg-dark text-white dark:border dark:border-line">
                <div className="grid gap-10 px-8 py-12 sm:px-10 md:px-14 md:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
                  <div className="max-w-2xl">
                    <div className="mb-6 flex items-center gap-4">
                      <img src="/images/crispshot/logo.png" alt="" width={56} height={56} className="size-14 rounded-2xl" aria-hidden="true" loading="lazy" />
                      <div>
                        <p className="text-sm font-medium text-white/85">CrispShot</p>
                        <p className="text-sm text-white/50">Windows Screenshot & Annotation Tool</p>
                      </div>
                    </div>
                    <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] font-[550] tracking-[-0.045em]">
                      Bereit für schnellere Screenshots.
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/68">
                      Lade CrispShot für Windows herunter oder sieh dir den Quellcode und die Release Notes auf GitHub an.
                    </p>
                    <p className="mt-6 text-sm text-white/45">Aktuell als Windows-Executable (.exe) verteilt · v1.0.0 · MIT License</p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
                    <a
                      href={downloadUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-white/90"
                    >
                      <Download size={16} aria-hidden="true" /> Download für Windows
                    </a>
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
                    >
                      GitHub <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a
                      href={releaseUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
                    >
                      Release Notes <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
