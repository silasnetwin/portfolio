import { Reveal } from '@/components/ui/Reveal'

export function AboutSection() {
  return (
    <section id="ueber-mich" className="pb-20 sm:pb-28 lg:pb-32">
      <div className="shell">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <img
              src="/logo-light.png"
              alt="Silas"
              width={112}
              height={112}
              className="mx-auto mb-8 size-32 rounded-full border-2 border-line-strong object-cover dark:hidden sm:size-40"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/logo-dark.png"
              alt="Silas"
              width={112}
              height={112}
              className="mx-auto mb-8 hidden size-32 rounded-full border-2 border-line-strong object-cover dark:block sm:size-40"
              loading="lazy"
              decoding="async"
            />
            <p className="eyebrow mb-5">Über mich</p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-[550] tracking-[-0.035em] text-ink">
              Hi, ich bin Silas.
            </h2>
            <p className="body-lg mx-auto mt-6 max-w-xl">
              Ich interessiere mich für Software, Apps und neue Technologien. Aktuell arbeite ich vor
              allem an SonaBar — einer privaten Diktier-App für Windows.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
