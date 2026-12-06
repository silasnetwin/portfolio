import { ArrowLeft, ArrowUpRight, Download, Search, Calculator, ArrowLeftRight, Terminal, Globe, Zap } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

const downloadUrl = 'https://github.com/silasnetwin/CrispRun/releases/download/v1.0.0/CrispRun.exe'
const repoUrl = 'https://github.com/silasnetwin/CrispRun'
const releaseUrl = 'https://github.com/silasnetwin/CrispRun/releases/tag/v1.0.0'

const features = [
  {
    icon: Search,
    label: 'Search everything',
    title: 'Find apps. Fast.',
    text: 'Index installed applications and Start Menu entries with real icons, fuzzy matching, and frequency ranking.',
  },
  {
    icon: Calculator,
    label: 'Calculate instantly',
    title: 'Math, right in the launcher.',
    text: 'Type a calculation and get the answer as a top result. Operators, parentheses, and common functions are supported.',
  },
  {
    icon: ArrowLeftRight,
    label: 'Convert anything',
    title: 'Units and currencies, in place.',
    text: 'Convert units offline and currencies with a daily cached rate feed — without opening another app.',
  },
  {
    icon: Terminal,
    label: 'Control Windows',
    title: 'System commands, one keystroke away.',
    text: 'Lock, sleep, restart, shut down, show your local IP, empty the recycle bin, or reload the index.',
  },
  {
    icon: Globe,
    label: 'Search the web',
    title: 'Jump straight to the web.',
    text: 'Use short prefixes for Google, YouTube, or GitHub — or fall back to a web search.',
  },
  {
    icon: Zap,
    label: 'Stay lightweight',
    title: 'Native speed. No bloat.',
    text: 'Built with C# and Windows Forms on .NET 10. No Electron, no WebView2, no background services.',
  },
]

function LauncherPreview() {
  return (
    <div className="mx-auto w-full max-w-[42rem]" aria-label="Illustrative CrispRun launcher preview">
      <div className="rounded-[1.4rem] border border-white/10 bg-[#141820] p-3 shadow-[0_28px_90px_rgba(0,0,0,0.38)] sm:p-4">
        <div className="rounded-[1rem] border border-[#2A3447] bg-[#171c25]">
          <div className="flex items-center gap-3 border-b border-[#2A3447] px-4 py-4 sm:px-5">
            <Search size={18} className="shrink-0 text-[#7f8ca3]" aria-hidden="true" />
            <div className="flex-1 text-[0.98rem] text-[#dbe4f2] sm:text-[1.05rem]">
              <span>145 * 19 + 42</span>
              <span className="ml-0.5 inline-block h-[1.1em] w-px translate-y-[2px] bg-[#6dd8ea] align-middle" aria-hidden="true" />
            </div>
            <span className="hidden rounded-md border border-[#2A3447] px-2 py-1 text-[0.65rem] font-medium tracking-[0.02em] text-[#8b97ab] sm:inline-flex">Ctrl + Space</span>
          </div>

          <div className="p-2">
            <div className="flex items-center gap-3 rounded-[0.8rem] bg-[#223047] px-3 py-3 sm:px-4">
              <div className="flex size-9 items-center justify-center rounded-[0.7rem] bg-[#1a7f93]/25 text-[#6dd8ea] ring-1 ring-[#6dd8ea]/20">
                <Calculator size={17} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[0.95rem] font-medium text-[#eef4ff]">2797</p>
                <p className="mt-0.5 text-xs text-[#8ea0b8]">Calculator result · Copy with Ctrl + C</p>
              </div>
              <span className="text-[0.68rem] text-[#7f8ca3]">Enter</span>
            </div>

            {[
              { icon: Search, title: 'Visual Studio Code', meta: 'Application', muted: true },
              { icon: Terminal, title: 'Lock', meta: 'System command', muted: true },
              { icon: Globe, title: 'Search Google for “145 * 19 + 42”', meta: 'Web quick search', muted: true },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-center gap-3 rounded-[0.8rem] px-3 py-3 sm:px-4">
                  <div className="flex size-9 items-center justify-center rounded-[0.7rem] bg-[#202938] text-[#8ea0b8] ring-1 ring-[#2A3447]">
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-[0.92rem] ${item.muted ? 'text-[#c7d3e3]' : 'text-[#eef4ff]'}`}>{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#7f8ca3]">{item.meta}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-soft">
        Illustrative UI preview based on documented CrispRun features. No real screenshot available in the repository.
      </p>
    </div>
  )
}

export function CrispRunPage() {
  const project = projects.find((p) => p.slug === 'crisprun')
  if (!project?.productPage) return null

  return (
    <>
      <Header projectSlug="crisprun" />
      <main id="main-content">
        <section className="pt-28 pb-14 sm:pt-36 sm:pb-18 lg:pt-40 lg:pb-24">
          <div className="shell-wide">
            <Reveal>
              <a href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink">
                <ArrowLeft size={15} aria-hidden="true" /> Back
              </a>
            </Reveal>

            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-end lg:gap-14 xl:gap-20">
              <Reveal>
                <div className="max-w-xl">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex size-14 items-center justify-center rounded-[1.1rem] bg-surface-alt ring-1 ring-line sm:size-16">
                      <img src="/images/crisprun/logo.png" alt="CrispRun logo" width={256} height={256} className="size-9 object-contain sm:size-10" loading="eager" decoding="async" />
                    </div>
                    <p className="eyebrow">Windows Utility</p>
                  </div>
                  <h1 className="max-w-[9ch] text-[clamp(3.1rem,7vw,5.8rem)] leading-[0.9] font-[550] tracking-[-0.06em] text-ink">
                    A faster way
                    <span className="mt-1 block text-muted">to use Windows.</span>
                  </h1>
                  <p className="mt-7 max-w-lg text-[1.0625rem] leading-relaxed text-muted sm:text-lg">
                    CrispRun is a lightweight Windows 11 launcher that brings app search, calculations, conversions and system commands into one instant interface.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    <a href={downloadUrl} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-on-ink transition-opacity hover:opacity-90">
                      <Download size={16} aria-hidden="true" /> Download for Windows
                    </a>
                    <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface-alt">
                      View on GitHub <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>

                  <dl className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
                    <div className="flex gap-2"><dt className="text-soft">Platform</dt><dd>Windows 11</dd></div>
                    <div className="flex gap-2"><dt className="text-soft">Version</dt><dd>v1.0.0</dd></div>
                    <div className="flex gap-2"><dt className="text-soft">Hotkey</dt><dd>Ctrl + Space</dd></div>
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <LauncherPreview />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 sm:py-28">
          <div className="shell-wide">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-16">
                <div>
                  <p className="eyebrow mb-4">The launcher</p>
                  <h2 className="h2 max-w-[11ch]">One bar. Many answers.</h2>
                </div>
                <p className="body-lg max-w-2xl lg:pt-10">
                  CrispRun is built to feel immediate. Open it with a global hotkey, type what you need, and get an app, calculation, conversion, command, or web shortcut — without breaking your flow.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 xl:grid-cols-3">
              {features.map((item, i) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.label} delay={i * 0.03}>
                    <div>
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
                  <p className="eyebrow mb-4">Built for speed</p>
                  <h2 className="h2 max-w-[11ch]">Native by design.</h2>
                  <p className="body mt-6 max-w-xl">
                    CrispRun uses native Windows technology instead of a browser runtime. The result is a small, focused launcher that starts fast and stays out of the way.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {['No Electron', 'No WebView2', 'Tray-first', 'Local settings'].map((tag) => (
                      <span key={tag} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted">{tag}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <div className="rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8">
                  <p className="label mb-5">Examples</p>
                  <div className="space-y-3">
                    {[
                      ['145 * 19 + 42', '2797'],
                      ['10 km in miles', '6.213712 mi'],
                      ['lock', 'Run system command'],
                      ['g crisp launcher', 'Google search'],
                    ].map(([input, result]) => (
                      <div key={input} className="flex items-center justify-between gap-4 rounded-2xl bg-surface-alt/70 px-4 py-4 ring-1 ring-line">
                        <span className="font-mono text-[0.82rem] text-ink">{input}</span>
                        <span className="text-sm text-muted">{result}</span>
                      </div>
                    ))}
                  </div>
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
                  <p className="eyebrow mb-3">Technical details</p>
                  <h2 className="h2 max-w-[10ch]">Small. Native. Ready.</h2>
                  <p className="body mt-6 max-w-md">
                    CrispRun is a native Windows 11 utility distributed as a single executable. Settings and cached rates are stored locally in AppData.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {[
                    ['Platform', 'Windows 11'],
                    ['Version', 'v1.0.0'],
                    ['License', 'MIT'],
                    ['Tech', 'C# / .NET 10 / Windows Forms'],
                    ['Hotkey', 'Ctrl + Space (configurable)'],
                    ['Distribution', 'Windows Executable (.exe)'],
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
                    <p className="mb-4 text-sm font-medium text-white/55">CrispRun for Windows</p>
                    <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] leading-[0.98] font-[550] tracking-[-0.045em]">
                      A faster way to use Windows.
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/68">
                      Download, source code, and release notes are available on GitHub.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
                    <a href={downloadUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-white/90">
                      <Download size={16} aria-hidden="true" /> Download for Windows
                    </a>
                    <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5">
                      View on GitHub <ArrowUpRight size={16} aria-hidden="true" />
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
