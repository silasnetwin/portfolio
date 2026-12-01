import { ArrowUpRight } from 'lucide-react'

const rows = [
  {
    index: '01',
    title: 'Web',
    detail: 'Full-stack products & interfaces',
  },
  {
    index: '02',
    title: 'Games',
    detail: 'Roblox, UEFN & game systems',
  },
  {
    index: '03',
    title: 'Systems',
    detail: 'Linux, Docker & self-hosting',
  },
]

/** Hero index card: a typographic summary of what the work covers. */
export function HeroPanel() {
  return (
    <aside aria-label="What I work on">
      <div className="hero-grid border-line bg-sand overflow-hidden rounded-[2rem] border p-5 sm:p-7">
        <div className="label text-ink-3 flex items-center justify-between">
          <span>S9K / Index</span>
          <span>001</span>
        </div>

        <ul className="mt-5">
          {rows.map((row) => (
            <li
              key={row.index}
              className="border-ink/10 grid grid-cols-[1.9rem_1fr] gap-3 border-t py-4 last:border-b sm:py-5"
            >
              <span className="label text-ink-3 pt-1">{row.index}</span>
              <div>
                <p className="text-[1.45rem] leading-none font-medium tracking-[-0.035em]">
                  {row.title}
                </p>
                <p className="text-ink-2 mt-1.5 text-[12.5px] leading-snug">{row.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="label text-ink-3 mt-5 flex items-center justify-between">
          <span>Build / ship / learn</span>
          <span className="bg-lime-deep size-2 rounded-full" aria-hidden="true" />
        </div>
      </div>

      <div className="on-dark bg-night text-cream relative z-10 -mt-3 w-[94%] rounded-2xl p-5 sm:-mt-5">
        <div className="label text-cream/55 flex items-center justify-between gap-4">
          <span>Now</span>
          <span className="text-cream flex items-center gap-1.5">
            <span className="bg-lime size-1.5 rounded-full" aria-hidden="true" />
            Building
          </span>
        </div>
        <ul className="text-cream/80 mt-3 space-y-1.5 text-[12.5px] leading-snug">
          <li className="flex items-center justify-between gap-3">
            <span>CLOVER VALLEY</span>
            <span className="text-cream/60">Roblox game</span>
          </li>
          <li className="flex items-center justify-between gap-3">
            <span>SonaBar</span>
            <span className="text-cream/60">Windows app</span>
          </li>
        </ul>
        <a
          href="#work"
          className="text-cream/80 hover:text-lime mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors"
        >
          See the projects
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  )
}
