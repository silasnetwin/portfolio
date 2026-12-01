import { skillGroups } from '@/data/skills'

import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const columnOffsets = ['', 'lg:mt-8', 'lg:mt-16']

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="pt-24 sm:pt-28 lg:pt-32">
      <SectionHeader
        index="03"
        label="Skills"
        headingId="skills-title"
        title={
          <>
            Tools I
            <br className="hidden sm:block" /> reach for.
          </>
        }
        note="A working toolkit, not a proficiency scoreboard. I go deep where a project needs it and learn the rest along the way."
        meta="03 areas"
      />

      <div className="shell mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} delay={index * 0.06} className={columnOffsets[index]}>
            <div className="border-line border-t pt-5">
              <div className="label text-ink-3 flex items-center justify-between">
                <span>{group.index}</span>
                <span>
                  {group.items.length} {group.items.length === 1 ? 'entry' : 'entries'}
                </span>
              </div>

              <h3 className="h3 mt-6">{group.title}</h3>
              <p className="text-ink-2 mt-2 max-w-[32ch] text-[13px] leading-relaxed">
                {group.description}
              </p>

              <ul className="border-line-soft mt-6 border-t">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="group border-line-soft flex items-center justify-between gap-4 border-b py-2.5"
                  >
                    <span className="text-[14.5px] tracking-[-0.005em]">{item}</span>
                    <span
                      aria-hidden="true"
                      className="bg-line group-hover:bg-lime-deep size-1.5 rounded-full transition-colors duration-200"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
