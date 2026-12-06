import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

const downloadUrl = 'https://github.com/silasnetwin/CrispDock/releases/download/v1.0.0/CrispDock.exe'
const repoUrl = 'https://github.com/silasnetwin/CrispDock'
const releaseUrl = 'https://github.com/silasnetwin/CrispDock/releases/tag/v1.0.0'

const features = [
  {
    eyebrow: 'Shake-to-Open',
    title: 'Schütteln. Shelf erscheint.',
    description:
      'Ein schneller Links-Rechts-Shake bei gehaltener linker Maustaste öffnet das Shelf direkt am Cursor. Die Erkennung nutzt einen Low-Level-Mouse-Hook (WH_MOUSE_LL) und lässt sich in der Sensitivität anpassen oder deaktivieren.',
    points: ['Shake-Geste während des Ziehens', 'Einstellbare Sensitivität', 'Optional nur per Hotkey'],
  },
  {
    eyebrow: 'Floating Shelf',
    title: 'Ein Ort für alles, was du gerade bewegst.',
    description:
      'Das kompakte, randlose Shelf bleibt im Vordergrund und nimmt Dateien, Ordner, Bilder (als temporäre PNGs) sowie Text oder URLs auf. Jeder Eintrag zeigt Icon, Name, Größe/Typ und kann einzeln entfernt werden.',
    points: ['Dateien, Ordner, Bilder, Text und URLs', 'Klare Item-Karten mit Windows-Icons', 'Einzeln entfernen oder alles leeren'],
    image: {
      src: '/images/crispdock/screenshots/shelf-files.png',
      alt: 'CrispDock Shelf mit mehreren gesammelten Dateien',
      width: 320,
      height: 360,
    },
  },
  {
    eyebrow: 'Drag & Drop',
    title: 'Sammeln jetzt. Ablegen später.',
    description:
      'Ziehe alles gesammelt mit „Alle ziehen“ in einen anderen Ordner oder eine App — oder ziehe einzelne Items direkt heraus. Nach dem Ablegen kann sich das Shelf optional automatisch schließen.',
    points: ['„Alle ziehen“ für den kompletten Inhalt', 'Einzelne Items per Drag herausziehen', 'Optionales Auto-Close nach Drag-out'],
  },
  {
    eyebrow: 'One-click ZIP',
    title: 'Alles als ZIP, sofort bereit.',
    description:
      'Mit einem Klick packt CrispDock den aktuellen Shelf-Inhalt in eine ZIP-Datei, die direkt weitergezogen werden kann — praktisch für schnelle Übergaben oder Uploads.',
    points: ['Ein Klick zu einer ZIP-Datei', 'ZIP direkt weiterziehen', 'Temporäre Dateien werden aufgeräumt'],
  },
  {
    eyebrow: 'Global Shortcut',
    title: 'Per Hotkey immer griffbereit.',
    description:
      'CrispDock lebt im System-Tray und öffnet sich per globalem Hotkey (Standard: Strg + Shift + D, konfigurierbar). Einstellungen werden lokal in %AppData%\\CrispDock\\settings.json gespeichert.',
    points: ['Globaler Hotkey (Standard Strg + Shift + D)', 'Tray-Menü und Doppelklick', 'Lokale Einstellungen, optionaler Autostart'],
  },
]

export function CrispDockPage() {
  const project = projects.find((p) => p.slug === 'crispdock')
  if (!project?.productPage) return null

  return (
    <>
      <Header projectSlug="crispdock" />
      <main id="main-content">
        <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(45,160,120,0.10),transparent_70%),linear-gradient(180deg,var(--color-bg)_0%,var(--color-surface-alt)_100%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(45,160,120,0.16),transparent_70%),linear-gradient(180deg,var(--color-bg)_0%,#101012_100%)]" />
          <div className="shell-wide">
            <Reveal>
              <a href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink">
                <ArrowLeft size={15} aria-hidden="true" /> Zurück
              </a>
            </Reveal>

            <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-16">
              <Reveal>
                <div>
                  <div className="mb-6 flex flex-wrap items-center gap-3">
                    <p className="eyebrow">Windows Utility</p>
                    <span className="inline-flex items-center rounded-full border border-line bg-surface/70 px-3 py-1 text-[0.72rem] font-medium tracking-[0.01em] text-muted">v1.0.0</span>
                  </div>

                  <h1 className="max-w-[9ch] text-[clamp(3rem,7vw,5.6rem)] leading-[0.92] font-[550] tracking-[-0.055em] text-ink">
                    Your files.
                    <span className="block text-muted">One place.</span>
                  </h1>

                  <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
                    CrispDock ist eine leichte, native Windows-Shelf-App. Sammle Dateien, Bilder und Links an einem schwebenden Ort — und ziehe alles gemeinsam weiter.
                  </p>

                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <a href={downloadUrl} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-on-ink transition-all hover:opacity-90">
                      <Download size={16} aria-hidden="true" />
                      Download für Windows
                    </a>
                    <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface">
                      View on GitHub <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] text-soft">
                    <span className="inline-flex items-center gap-2"><span className="size-1 rounded-full bg-ink/25" aria-hidden="true" />Windows 10/11</span>
                    <span className="inline-flex items-center gap-2"><span className="size-1 rounded-full bg-ink/25" aria-hidden="true" />v1.0.0</span>
                    <span className="inline-flex items-center gap-2"><span className="size-1 rounded-full bg-ink/25" aria-hidden="true" />MIT License</span>
                    <span className="inline-flex items-center gap-2"><span className="size-1 rounded-full bg-ink/25" aria-hidden="true" />~17 MB RAM idle</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
                  <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_30%,rgba(45,160,120,0.18),transparent_62%)] blur-2xl dark:bg-[radial-gradient(circle_at_50%_30%,rgba(45,160,120,0.24),transparent_62%)]" />
                  <div className="overflow-hidden rounded-[1.75rem] border border-line-strong/80 bg-surface/80 p-3 shadow-[0_24px_80px_rgba(23,23,25,0.10)] backdrop-blur-sm dark:shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:p-4">
                    <div className="overflow-hidden rounded-[1.15rem] border border-line bg-[linear-gradient(180deg,#f7f7f8_0%,#eceef1_100%)] dark:bg-[linear-gradient(180deg,#232327_0%,#18181b_100%)]">
                      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                        <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                        <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
                        <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
                        <span className="ml-3 text-[0.72rem] font-medium tracking-[0.01em] text-soft">CrispDock</span>
                      </div>
                      <div className="grid min-h-[320px] items-center gap-8 px-6 py-8 sm:px-8 sm:py-10 lg:grid-cols-[auto_minmax(0,1fr)]">
                        <div className="mx-auto">
                          <img
                            src="/images/crispdock/screenshots/shelf-files.png"
                            alt="CrispDock Shelf mit gesammelten Dateien"
                            width={320}
                            height={360}
                            className="w-[280px] max-w-full rounded-[1rem] shadow-[0_18px_50px_rgba(0,0,0,0.22)] ring-1 ring-black/10 dark:ring-white/10 sm:w-[320px]"
                            loading="eager"
                            decoding="async"
                            fetchPriority="high"
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="label mb-5">Echte App-Ansicht</p>
                          <h2 className="text-2xl font-[550] tracking-[-0.03em] text-ink sm:text-[2rem]">Das Shelf, das alles zusammenhält.</h2>
                          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                            Dateien, Bilder und Text sammeln, dann gemeinsam weiterziehen oder als ZIP packen — in einem kleinen nativen Windows-Fenster.
                          </p>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {['Floating Shelf', 'Drag & Drop', 'One-click ZIP', 'Global Shortcut'].map((t) => (
                              <span key={t} className="rounded-full border border-line bg-surface/80 px-3 py-1.5 text-[0.72rem] text-muted">{t}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-center text-xs text-soft">Echte CrispDock-UI (Shelf-Ansicht) · Windows 10/11</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-surface/40">
          <div className="shell-wide py-5">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted sm:justify-between">
              <span className="font-medium text-ink">Ein schwebendes Shelf für den Drag-and-Drop-Alltag.</span>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                <span>Shake</span><span className="text-line-strong" aria-hidden="true">/</span>
                <span>Shelf</span><span className="text-line-strong" aria-hidden="true">/</span>
                <span>Drag & Drop</span><span className="text-line-strong" aria-hidden="true">/</span>
                <span>ZIP</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-28 lg:py-32">
          <div className="shell-wide">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">Warum CrispDock</p>
                <h2 className="h2 max-w-[14ch]">Weniger Hin und Her. Mehr Flow.</h2>
                <p className="body mt-6 max-w-xl">
                  CrispDock fängt Dateien, Bilder und Links zwischen, wenn du sie gerade brauchst. Nativ für Windows, leichtgewichtig und sofort wieder aus dem Weg.
                </p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                { title: 'Sammeln', text: 'Dateien aus verschiedenen Orten in einem Shelf zusammenziehen — dann gemeinsam weitergeben.' },
                { title: 'Sofort da', text: 'Shake-to-Open oder globaler Hotkey bringen das Shelf direkt zum Cursor.' },
                { title: 'Leicht', text: 'Native WinForms-App mit kleinem Idle-Footprint (~17 MB RAM laut Projekt).' },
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
              <div className={`grid items-start gap-10 lg:gap-16 ${feature.image ? 'lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]' : 'lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]'}`}>
                <Reveal>
                  <div>
                    <p className="eyebrow mb-3">{feature.eyebrow}</p>
                    <h2 className="h2 max-w-[12ch]">{feature.title}</h2>
                    <p className="body mt-6 max-w-xl">{feature.description}</p>
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  {feature.image ? (
                    <div className="rounded-[1.75rem] border border-line bg-surface-alt/60 p-6 sm:p-8">
                      <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start">
                        <img
                          src={feature.image.src}
                          alt={feature.image.alt}
                          width={feature.image.width}
                          height={feature.image.height}
                          className="w-[260px] max-w-full rounded-[1rem] shadow-[0_16px_40px_rgba(0,0,0,0.18)] ring-1 ring-black/10 dark:ring-white/10 sm:w-[300px]"
                          loading="lazy"
                          decoding="async"
                        />
                        <ul className="w-full space-y-4">
                          {feature.points.map((point, idx) => (
                            <li key={point} className="flex gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                              <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-surface text-xs font-medium text-muted">{i + 1}.{idx + 1}</span>
                              <span className="text-[0.9375rem] leading-relaxed text-ink/82">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8">
                      <ul className="space-y-4">
                        {feature.points.map((point, idx) => (
                          <li key={point} className="flex gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                            <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-alt text-xs font-medium text-muted">{i + 1}.{idx + 1}</span>
                            <span className="text-[0.9375rem] leading-relaxed text-ink/82">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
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
                  <p className="body mt-6 max-w-xl">CrispDock ist eine eigenständige Windows-Utility mit Fokus auf einen schnellen Drag-and-Drop-Workflow. Die Anwendung wird aktuell als Windows-Executable verteilt.</p>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <dl className="divide-y divide-line border-y border-line">
                  {[
                    { label: 'Plattform', value: 'Windows 10/11' },
                    { label: 'Version', value: 'v1.0.0' },
                    { label: 'Lizenz', value: 'MIT' },
                    { label: 'Technik', value: 'C# / WinForms / .NET 10' },
                    { label: 'RAM', value: '~17 MB idle (laut Projekt)' },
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
                      <img src="/images/crispdock/logo.png" alt="" width={56} height={56} className="size-14 rounded-2xl" aria-hidden="true" loading="lazy" />
                      <div>
                        <p className="text-sm font-medium text-white/85">CrispDock</p>
                        <p className="text-sm text-white/50">Windows Drag-and-Drop Shelf</p>
                      </div>
                    </div>
                    <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] font-[550] tracking-[-0.045em]">Collect anything. Move everything.</h2>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/68">Lade CrispDock für Windows herunter oder sieh dir den Quellcode und die Release Notes auf GitHub an.</p>
                    <p className="mt-6 text-sm text-white/45">Aktuell als Windows-Executable (.exe) verteilt · v1.0.0 · MIT License</p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
                    <a href={downloadUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-white/90"><Download size={16} aria-hidden="true" /> Download für Windows</a>
                    <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
                    <a href={releaseUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5">Release Notes <ArrowUpRight size={16} aria-hidden="true" /></a>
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
