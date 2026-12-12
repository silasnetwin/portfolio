import { ArrowLeft, ArrowUpRight, Calculator, Binary, LineChart, ArrowLeftRight, Download } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

const downloadUrl = 'https://github.com/silasnetwin/CrispCalc/releases/download/v1.0.0/CrispCalc-v1.0.0-win-x64-framework-dependent.exe'
const downloadStandaloneUrl = 'https://github.com/silasnetwin/CrispCalc/releases/download/v1.0.0/CrispCalc-v1.0.0-win-x64-self-contained.exe'
const repoUrl = 'https://github.com/silasnetwin/CrispCalc'
const releaseUrl = 'https://github.com/silasnetwin/CrispCalc/releases/tag/v1.0.0'

const capabilities = [
  {
    icon: Calculator,
    label: 'Standard & Wissenschaftlich',
    title: 'Präzise rechnen. Ohne Gleitkomma-Überraschungen.',
    text: 'Eigener Shunting-Yard-Parser mit decimal-Präzision, Trigonometrie (DEG/RAD/GRAD), 2nd-Funktionen sowie Verlauf und Speicher.',
  },
  {
    icon: Binary,
    label: 'Programmierer',
    title: 'Bit-genau für Entwickler.',
    text: '64-Bit-Integer (QWORD/DWORD/WORD/BYTE), Live-Anzeige für HEX/DEC/OCT/BIN, bitweise Operatoren und interaktive 64-Bit-Tastatur.',
  },
  {
    icon: LineChart,
    label: 'Grafik-Plotter',
    title: 'Funktionen sehen, nicht nur berechnen.',
    text: 'f(x)-Plotter mit hardwarebeschleunigtem WPF-DrawingContext-Rendering, Zoom, Pan, Fadenkreuz sowie Nullstellen- und Schnittpunktanalyse.',
  },
  {
    icon: ArrowLeftRight,
    label: 'Umrechner & Datum',
    title: '8 Umrechner. Live in beide Richtungen.',
    text: 'Bidirektionale Live-Umrechnung für Länge, Gewicht, Temperatur, Daten (KB/KiB), Zeit, Geschwindigkeit, Fläche und Volumen plus Datumsrechner.',
  },
]

const screenshots = [
  { src: '/images/crispcalc/screenshots/standard.png', alt: 'CrispCalc Standardmodus', label: 'Standard' },
  { src: '/images/crispcalc/screenshots/programmer.png', alt: 'CrispCalc Programmierer-Modus', label: 'Programmierer' },
  { src: '/images/crispcalc/screenshots/graph.png', alt: 'CrispCalc Grafik-Plotter mit f(x)', label: 'Grafik (f(x))' },
]

export function CrispCalcPage() {
  const project = projects.find((p) => p.slug === 'crispcalc')
  if (!project?.productPage) return null

  return (
    <>
      <Header projectSlug="crispcalc" />
      <main id="main-content">
        <section className="pt-28 pb-14 sm:pt-36 sm:pb-18 lg:pt-40 lg:pb-24">
          <div className="shell-wide">
            <Reveal>
              <a href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink">
                <ArrowLeft size={15} aria-hidden="true" /> Zurück
              </a>
            </Reveal>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
              <Reveal>
                <div className="max-w-3xl">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-surface-alt ring-1 ring-line sm:size-16">
                      <img src="/images/crispcalc/logo.png" alt="CrispCalc App-Icon" width={64} height={64} className="size-9 object-contain sm:size-10" loading="eager" decoding="async" />
                    </div>
                    <p className="eyebrow">Windows Utility</p>
                  </div>
                  <h1 className="max-w-[10ch] text-[clamp(3.2rem,7.5vw,6.2rem)] leading-[0.9] font-[550] tracking-[-0.06em] text-ink">
                    Rechnen.
                    <span className="mt-1 block text-muted">Ohne Ballast.</span>
                  </h1>
                  <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
                    Der extrem leichtgewichtige Windows-11-Taschenrechner – nativ in C# / .NET 8, ohne Bloat.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.04}>
                <div className="flex flex-col items-start gap-5 lg:items-end lg:pb-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <a href={downloadUrl} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-on-ink transition-opacity hover:opacity-90">
                      <Download size={16} aria-hidden="true" /> Download für Windows (~0,67 MB)
                    </a>
                    <a href={downloadStandaloneUrl} className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface-alt">
                      <Download size={16} aria-hidden="true" /> Standalone EXE (inkl. .NET)
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface-alt">
                      GitHub <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                  <dl className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted lg:justify-end">
                    <div className="flex gap-2"><dt className="text-soft">Plattform</dt><dd>Windows 10/11</dd></div>
                    <div className="flex gap-2"><dt className="text-soft">Version</dt><dd>v1.0.0</dd></div>
                    <div className="flex gap-2"><dt className="text-soft">Lizenz</dt><dd>MIT</dd></div>
                  </dl>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08}>
              <div className="mt-12 sm:mt-14">
                <div className="overflow-hidden rounded-[1.5rem] border border-line bg-surface-alt/35 p-2 shadow-[0_28px_90px_rgba(23,23,25,0.10)] dark:shadow-[0_28px_90px_rgba(0,0,0,0.32)] sm:p-3 lg:p-4">
                  <img
                    src="/images/crispcalc/screenshots/standard.png"
                    alt="CrispCalc Standardmodus im dunklen Windows-11-Design"
                    width={380}
                    height={600}
                    className="mx-auto w-full max-w-[420px] rounded-[0.9rem] border border-line/70"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-soft">
                  Echte CrispCalc-UI (Standardmodus, Windows 11 Dark).
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line py-20 sm:py-28">
          <div className="shell-wide">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-16">
                <div>
                  <p className="eyebrow mb-4">Das Werkzeug</p>
                  <h2 className="h2 max-w-[11ch]">Alles für den Alltag. Nichts drumherum.</h2>
                </div>
                <p className="body-lg max-w-2xl lg:pt-10">
                  CrispCalc ist ein nativer Windows-Rechner für Tempo und Präzision: klein, direkt startklar und ohne UI-Ballast. Vom schnellen Kopfrechnen bis zum Bit-Toggle und Funktionsplot bleibt alles in einer schlanken App.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 xl:grid-cols-4">
              {capabilities.map((item, i) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.label} delay={i * 0.04}>
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-full bg-surface-alt text-ink ring-1 ring-line">
                          <Icon size={18} aria-hidden="true" />
                        </div>
                        <p className="text-sm font-medium text-muted">{item.label}</p>
                      </div>
                      <h3 className="mt-5 text-[1.35rem] leading-[1.15] font-[550] tracking-[-0.03em] text-ink">{item.title}</h3>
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
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">Screenshots</p>
                <h2 className="h2 max-w-[12ch]">Ein Rechner, viele Modi.</h2>
                <p className="body mt-6 max-w-xl">
                  Standard, Programmierer und Grafik-Plotter – dieselbe native App, dieselbe klare Oberfläche.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {screenshots.map((shot, i) => (
                <Reveal key={shot.src} delay={i * 0.04}>
                  <figure className="overflow-hidden rounded-[1.25rem] border border-line bg-surface-alt/40 p-2 sm:p-3">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.label === 'Standard' ? 380 : shot.label === 'Programmierer' ? 860 : 1000}
                      height={shot.label === 'Standard' ? 600 : shot.label === 'Programmierer' ? 680 : 700}
                      className="w-full rounded-[0.85rem] border border-line/70"
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className="px-1 pt-3 text-sm font-medium text-muted">{shot.label}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 sm:py-28">
          <div className="shell-wide">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-16">
              <Reveal>
                <div>
                  <p className="eyebrow mb-3">Technische Details</p>
                  <h2 className="h2 max-w-[10ch]">Nativ. Klein. Offen.</h2>
                  <p className="body mt-6 max-w-md">
                    Native Windows-Anwendung, verteilt als einzelnes Executable. Keine Drittanbieter-UI, keine Cloud-Abhängigkeit im Kern.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {[
                    ['Plattform', 'Windows 10/11'],
                    ['Version', 'v1.0.0'],
                    ['Lizenz', 'MIT'],
                    ['Technik', 'C# / .NET 8 / WPF'],
                    ['Engine', 'Eigener decimal-Parser (Shunting-Yard)'],
                    ['Verteilung', 'Single-File EXE (~0,67 MB, framework-dependent)'],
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

        <section className="border-t border-line py-20 sm:py-28">
          <div className="shell-wide">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:items-start lg:gap-16">
              <Reveal>
                <div>
                  <p className="eyebrow mb-4">Windows-11-Integration</p>
                  <h2 className="h2 max-w-[12ch]">Fühlt sich an wie Windows.</h2>
                  <p className="body mt-6 max-w-xl">
                    CrispCalc setzt auf ein dunkles Fluent-Design mit Mica/Dark-Backdrop, nativen Steuerelementen und einem kompakten Always-on-Top-Modus für schnelles Nebenbei-Rechnen.
                  </p>
                  <div className="mt-8 space-y-4 border-t border-line pt-6">
                    {[
                      ['Fluent-Design', 'Dunkles Windows-11-Look-and-Feel mit DWM-Backdrop/Mica-Stil.'],
                      ['Kompaktmodus', '„Immer im Vordergrund“ als schlankes Overlay-Fenster.'],
                      ['Alltagstauglich', 'Single-Instance, Tastatur- & Clipboard-Support, gespeicherte Einstellungen.'],
                    ].map(([label, value]) => (
                      <div key={label} className="grid gap-1 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-4">
                        <p className="text-sm font-medium text-ink">{label}</p>
                        <p className="text-sm leading-relaxed text-muted">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="overflow-hidden rounded-[1.25rem] border border-line bg-surface-alt/40 p-2 sm:p-3">
                  <img
                    src="/images/crispcalc/screenshots/graph.png"
                    alt="CrispCalc Grafik-Plotter mit Funktion f(x)"
                    width={1000}
                    height={700}
                    className="w-full rounded-[0.85rem] border border-line/70"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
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
                    <p className="mb-4 text-sm font-medium text-white/55">CrispCalc für Windows</p>
                    <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] leading-[0.98] font-[550] tracking-[-0.045em]">
                      Ein Taschenrechner, der nicht im Weg steht.
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/68">
                      Download, Quellcode und Release Notes sind öffentlich auf GitHub verfügbar.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
                    <a href={downloadUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-white/90">
                      <Download size={16} aria-hidden="true" /> Download für Windows (~0,67 MB)
                    </a>
                    <a href={downloadStandaloneUrl} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5">
                      <Download size={16} aria-hidden="true" /> Standalone EXE (inkl. .NET)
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

