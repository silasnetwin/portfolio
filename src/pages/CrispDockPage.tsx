import { ArrowLeft, ArrowUpRight, Download, Layers, MousePointerClick, Package, Keyboard, Hand } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

const downloadUrl = 'https://github.com/silasnetwin/CrispDock/releases/download/v1.0.0/CrispDock.exe'
const repoUrl = 'https://github.com/silasnetwin/CrispDock'
const releaseUrl = 'https://github.com/silasnetwin/CrispDock/releases/tag/v1.0.0'

const features = [
  {
    icon: Layers,
    label: 'Floating Shelf',
    title: 'Ein Zwischenstopp für Dateien.',
    text: 'Dateien, Ordner, Bilder, Text oder URLs im Shelf sammeln. Jeder Eintrag zeigt Icon, Name und Größe und lässt sich einzeln entfernen.',
  },
  {
    icon: Hand,
    label: 'Shake-to-Open',
    title: 'Erscheint, wenn du ziehst.',
    text: 'Ein kurzer Links-Rechts-Shake bei gehaltener Maustaste öffnet das Shelf am Cursor. Sensitivität einstellbar, alternativ nur per Hotkey.',
  },
  {
    icon: MousePointerClick,
    label: 'Drag & Drop',
    title: 'Alles zusammen weiterziehen.',
    text: 'Einzelne Items oder den kompletten Inhalt per „Alle ziehen“ in einen Ordner oder eine App ziehen. Optional schließt sich das Shelf danach.',
  },
  {
    icon: Package,
    label: 'One-click ZIP',
    title: 'Schnell gebündelt.',
    text: 'Den aktuellen Shelf-Inhalt mit einem Klick als ZIP bereitstellen und direkt weiterziehen. Temporäre Dateien werden beim Aufräumen entfernt.',
  },
  {
    icon: Keyboard,
    label: 'Global Shortcut',
    title: 'Immer im Tray bereit.',
    text: 'Standard-Hotkey Strg + Shift + D, konfigurierbar. Einstellungen werden lokal in %AppData%\\CrispDock gespeichert.',
  },
]

function WorkflowSchematic() {
  const steps = [
    { nr: '01', title: 'Sammeln', text: 'Dateien aus verschiedenen Orten ins Shelf ziehen.' },
    { nr: '02', title: 'Zwischenlagern', text: 'Alles bleibt kurz an einem schwebenden Ort bereit.' },
    { nr: '03', title: 'Weiterziehen', text: 'Einzeln, gesammelt oder als ZIP ablegen.' },
  ]
  return (
    <div className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-8">
      <p className="label mb-6">Schematischer Ablauf</p>
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.nr} className="relative rounded-[1.25rem] bg-surface-alt/70 p-5 ring-1 ring-line">
            <p className="text-xs font-medium tracking-[0.08em] text-soft">{step.nr}</p>
            <p className="mt-4 text-lg font-[550] tracking-[-0.02em] text-ink">{step.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            {i < steps.length - 1 && (
              <div className="mt-4 hidden text-sm text-soft md:block" aria-hidden="true">→</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function CrispDockPage() {
  const project = projects.find((p) => p.slug === 'crispdock')
  if (!project?.productPage) return null

  return (
    <>
      <Header projectSlug="crispdock" />
      <main id="main-content">
        <section className="pt-28 pb-14 sm:pt-36 sm:pb-18 lg:pt-40 lg:pb-24">
          <div className="shell-wide">
            <Reveal>
              <a href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink">
                <ArrowLeft size={15} aria-hidden="true" /> Zurück
              </a>
            </Reveal>

            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)] lg:items-end lg:gap-14 xl:gap-20">
              <Reveal>
                <div className="max-w-xl">
                  <p className="eyebrow mb-5">Windows Utility</p>
                  <h1 className="max-w-[8ch] text-[clamp(3.1rem,7vw,5.8rem)] leading-[0.9] font-[550] tracking-[-0.06em] text-ink">
                    Your files.
                    <span className="mt-1 block text-muted">One place.</span>
                  </h1>
                  <p className="mt-7 max-w-lg text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
                    CrispDock ist ein schwebendes Shelf für Windows. Dateien sammeln, kurz parken, dann gemeinsam weiterziehen — ohne Fenster-Chaos.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    <a href={downloadUrl} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-on-ink transition-opacity hover:opacity-90">
                      <Download size={16} aria-hidden="true" /> Für Windows herunterladen
                    </a>
                    <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface-alt">
                      GitHub <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>

                  <dl className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
                    <div className="flex gap-2"><dt className="text-soft">Plattform</dt><dd>Windows 10/11</dd></div>
                    <div className="flex gap-2"><dt className="text-soft">Version</dt><dd>v1.0.0</dd></div>
                    <div className="flex gap-2"><dt className="text-soft">Lizenz</dt><dd>MIT</dd></div>
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="mx-auto w-full max-w-[34rem] lg:max-w-none">
                  <div className="rounded-[1.75rem] border border-line bg-[linear-gradient(180deg,var(--color-surface-alt)_0%,var(--color-bg)_100%)] p-6 sm:p-10">
                    <div className="mx-auto w-fit">
                      <img
                        src="/images/crispdock/screenshots/shelf-files.png"
                        alt="CrispDock Shelf-Fenster mit mehreren gesammelten Dateien"
                        width={320}
                        height={360}
                        className="w-[280px] max-w-full rounded-[1rem] shadow-[0_20px_60px_rgba(0,0,0,0.20)] ring-1 ring-black/10 dark:shadow-[0_24px_70px_rgba(0,0,0,0.42)] dark:ring-white/10 sm:w-[340px]"
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                      />
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-soft">
                    Echte CrispDock-UI (Shelf-Ansicht mit Beispiel-Dateien).
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 sm:py-28">
          <div className="shell-wide">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-16">
                <div>
                  <p className="eyebrow mb-4">Das Prinzip</p>
                  <h2 className="h2 max-w-[10ch]">Sammeln. Parken. Ablegen.</h2>
                </div>
                <p className="body-lg max-w-2xl lg:pt-10">
                  Drag & Drop scheitert oft nicht am Ziehen, sondern am Ziel. CrispDock gibt dir einen kleinen, schwebenden Zwischenraum — bis alles bereit ist.
                </p>
              </div>
            </Reveal>
            <div className="mt-12">
              <Reveal delay={0.04}>
                <WorkflowSchematic />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 sm:py-28">
          <div className="shell-wide">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">Funktionen</p>
                <h2 className="h2 max-w-[12ch]">Klein im System. Groß im Alltag.</h2>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {features.map((item, i) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.label} delay={i * 0.03}>
                    <div className="border-t border-line pt-6">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-full bg-surface-alt text-ink ring-1 ring-line">
                          <Icon size={18} aria-hidden="true" />
                        </div>
                        <p className="text-sm font-medium text-muted">{item.label}</p>
                      </div>
                      <h3 className="mt-5 text-[1.3rem] leading-[1.15] font-[550] tracking-[-0.03em] text-ink">{item.title}</h3>
                      <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 sm:py-28">
          <div className="shell-wide">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-16">
              <Reveal>
                <div>
                  <p className="eyebrow mb-3">Technische Details</p>
                  <h2 className="h2 max-w-[10ch]">Leicht. Nativ. Lokal.</h2>
                  <p className="body mt-6 max-w-md">
                    CrispDock läuft als kleines Tray-Tool auf Windows. Einstellungen werden lokal gespeichert; temporäre Dateien räumt die App beim Entfernen oder Schließen auf.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {[
                    ['Plattform', 'Windows 10/11'],
                    ['Version', 'v1.0.0'],
                    ['Lizenz', 'MIT'],
                    ['Technik', 'C# / WinForms / .NET 10'],
                    ['RAM', '~17 MB idle (laut Projekt)'],
                    ['Verteilung', 'Windows Executable (.exe)'],
                  ].map(([label, value]) => (
                    <div key={label} className="border-t border-line pt-4">
                      <dt className="text-sm text-soft">{label}</dt>
                      <dd className="mt-1.5 text-sm font-medium leading-relaxed text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-28">
          <div className="shell-wide">
            <Reveal>
              <div className="rounded-[2rem] bg-dark px-8 py-10 text-white dark:border dark:border-line sm:px-10 md:px-14 md:py-14">
                <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                  <div className="max-w-2xl">
                    <p className="mb-4 text-sm font-medium text-white/55">CrispDock für Windows</p>
                    <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] leading-[0.98] font-[550] tracking-[-0.045em]">
                      Ein Shelf, das Drag & Drop entspannt.
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/68">
                      Download, Quellcode und Release Notes sind öffentlich auf GitHub verfügbar.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
                    <a href={downloadUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-white/90">
                      <Download size={16} aria-hidden="true" /> Download für Windows
                    </a>
                    <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5">
                      GitHub <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a href={releaseUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white">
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
