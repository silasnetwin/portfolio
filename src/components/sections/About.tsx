import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const principles = [
  {
    index: '01',
    title: 'Build to learn',
    body: 'Every project starts as a reason to understand something better.',
  },
  {
    index: '02',
    title: 'Own the stack',
    body: 'Interface, backend and deployment. I like seeing the whole picture.',
  },
  {
    index: '03',
    title: 'Finish the details',
    body: 'The last ten percent is usually the part people remember.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-24 sm:pt-28 lg:pt-32">
      <SectionHeader
        index="01"
        label="About"
        headingId="about-title"
        title={
          <>
            I learn by making
            <br className="hidden sm:block" /> things real.
          </>
        }
        note="Most of what I know came from building something and fixing what broke. That is still the loop: sketch it, build a version, learn, repeat."
        meta="Silas / 9K"
      />

      <div className="shell mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <p className="lede text-ink max-w-[56ch]">
            I’m Silas, a developer and digital creator. Most of my time goes into software — web
            apps, small tools, game projects and the servers that keep everything running.
          </p>
          <div className="text-ink-2 mt-6 max-w-[58ch] space-y-5 text-[15px] leading-[1.72]">
            <p>
              I’m interested in the whole path of a product: the interface people touch, the code
              underneath and the infrastructure that carries it. I use AI-assisted workflows to move
              faster, but I want to understand what I ship.
            </p>
            <p>
              I’m not collecting logos or chasing a title. I’d rather get a few things genuinely
              finished, stay curious, and keep learning as I go. The projects below are the honest
              current state of that.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
          <p className="label text-ink-3">How I work</p>
          <ul className="border-line mt-4 border-t">
            {principles.map((principle) => (
              <li
                key={principle.index}
                className="border-line grid grid-cols-[1.9rem_1fr] gap-3 border-b py-4"
              >
                <span className="label text-ink-3 pt-0.5">{principle.index}</span>
                <div>
                  <h3 className="text-[14px] font-medium tracking-[-0.01em]">{principle.title}</h3>
                  <p className="text-ink-2 mt-1 text-[13px] leading-relaxed">{principle.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="shell mt-14">
        <p className="border-line text-ink-2 flex flex-wrap items-center gap-x-3 gap-y-2 border-t pt-5 text-[13px]">
          <span className="flex items-center gap-2">
            <span className="bg-lime-deep size-1.5 rounded-full" aria-hidden="true" />
            <span className="label text-ink-3">Currently building</span>
          </span>
          <span className="text-line" aria-hidden="true">
            /
          </span>
          <span>CLOVER VALLEY, SonaBar, and a homelab that keeps growing.</span>
        </p>
      </Reveal>
    </section>
  )
}
