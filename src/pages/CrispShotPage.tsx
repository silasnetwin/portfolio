import { ArrowLeft, ArrowUpRight, Download, Crop, Pencil, ScanText, Command } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

const downloadUrl = 'https://github.com/silasnetwin/CrispShot/releases/download/v1.0.0/CrispShot.exe'
const repoUrl = 'https://github.com/silasnetwin/CrispShot'
const releaseUrl = 'https://github.com/silasnetwin/CrispShot/releases/tag/v1.0.0'

const capabilities = [
  {
    icon: Crop,
    label: 'Capture',
    title: 'Ausschnitt. Fenster. Vollbild.',
    text: 'Rechteck mit Resize-Handles, Freiform-Auswahl mit transparentem PNG-Export, Fensterauswahl mit korrekten Grenzen und Vollbild-Capture — auch auf mehreren Monitoren.',
  },
  {
    icon: Pencil,
    label: 'Annotate',
    title: 'Markieren, direkt im Bild.',
    text: 'Stift, Pfeile, Rechtecke, Pixelate für sensible Stellen und editierbarer Text. Vier Farben, drei Strichstärken und Undo halten den Editor kompakt.',
  },
  {
    icon: ScanText,
    label: 'OCR',
    title: 'Text erkennen. Lokal.',
    text: 'Windows.Media.Ocr liest Text aus dem ausgewählten Bereich und kopiert ihn in die Zwischenablage. Ohne Cloud-Dienst, ohne Konto.',
  },
  {
    icon: Command,
    label: 'Workflow',
    title: 'Schnell da. Schnell wieder weg.',
    text: 'Win + Shift + S, QuickCopy, Enter zum Kopieren, Strg + S zum Speichern als PNG. Tray-App mit konfigurierbarem Speicherordner und optionalem Autostart.',
  },
]

export function CrispShotPage() {
  const project = projects.find((p) => p.slug === 'crispshot')
  if (!project?.productPage) return null

  return (
    <>
      <Header projectSlug="crispshot" />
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
                  <p className="eyebrow mb-5">Windows Utility</p>
                  <h1 className="max-w-[9ch] text-[clamp(3.2rem,7.5vw,6.2rem)] leading-[0.9] font-[550] tracking-[-0.06em] text-ink">
                    Screenshots.
                    <span className="mt-1 block text-muted">Refined.</span>
                  </h1>
                  <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
                    CrispShot ist ein natives Screenshot-Tool für Windows. Erfassen, markieren, Text lokal erkennen — ohne den Workflow zu unterbrechen.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.04}>
                <div className="flex flex-col items-start gap-5 lg:items-end lg:pb-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <a href={downloadUrl} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-on-ink transition-opacity hover:opacity-90">
                      <Download size={16} aria-hidden="true" /> Für Windows herunterladen
                    </a>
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
                    src="/images/crispshot/screenshots/crispshot-editor.png"
                    alt="CrispShot Overlay-Editor mit Auswahlbereich und Werkzeugleiste"
                    width={1400}
                    height={820}
                    className="w-full rounded-[0.9rem] border border-line/70"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-soft">
                  Echte CrispShot-UI (Overlay/Editor, Demo-Modus auf kontrolliertem Beispielbild).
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
                  <h2 className="h2 max-w-[11ch]">Alles für den Shot. Nichts drumherum.</h2>
                </div>
                <p className="body-lg max-w-2xl lg:pt-10">
                  CrispShot ist für den Moment gebaut, in dem ein Screenshot einfach sitzen muss: Bereich wählen, markieren, Text kopieren, fertig. Nativ für Windows, lokal und mit kleinem Fußabdruck.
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
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:items-start lg:gap-16">
              <Reveal>
                <div>
                  <p className="eyebrow mb-4">Produktansicht</p>
                  <h2 className="h2 max-w-[12ch]">Der Editor, wenn er gebraucht wird.</h2>
                  <p className="body mt-6 max-w-xl">
                    Nach der Auswahl öffnet CrispShot den Editor direkt über dem Screenshot: Werkzeuge, Farben und Aktionen sind sofort erreichbar. Die Ansicht unten zeigt die echte Overlay-/Editor-UI.
                  </p>
                  <div className="mt-8 space-y-4 border-t border-line pt-6">
                    {[
                      ['Auswahl', 'Rechteck, Freiform, Fenster oder Vollbild.'],
                      ['Werkzeuge', 'Stift, Pfeil, Rechteck, Pixelate und Text.'],
                      ['Ausgabe', 'Kopieren, PNG speichern oder Text per OCR übernehmen.'],
                    ].map(([label, value]) => (
                      <div key={label} className="grid gap-1 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">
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
                    src="/images/crispshot/screenshots/crispshot-editor.png"
                    alt="CrispShot Overlay-Editor mit ausgewähltem Bereich und Werkzeugleiste"
                    width={1400}
                    height={820}
                    className="w-full rounded-[0.85rem] border border-line/70"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 sm:py-28">
          <div className="shell-wide">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-16">
              <Reveal>
                <div>
                  <p className="eyebrow mb-3">Technische Details</p>
                  <h2 className="h2 max-w-[10ch]">Kompakt gebaut.</h2>
                  <p className="body mt-6 max-w-md">
                    Native Windows-Anwendung, verteilt als einzelnes Executable. Keine Konten, keine Cloud-Verarbeitung im Kern-Workflow.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {[
                    ['Plattform', 'Windows 10/11'],
                    ['Version', 'v1.0.0'],
                    ['Lizenz', 'MIT'],
                    ['Technik', 'C# / .NET 10 / Windows Forms'],
                    ['APIs', 'Win32 API, WinRT, Windows.Media.Ocr'],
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
                    <p className="mb-4 text-sm font-medium text-white/55">CrispShot für Windows</p>
                    <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] leading-[0.98] font-[550] tracking-[-0.045em]">
                      Ein Screenshot-Tool, das nicht im Weg steht.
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
