import { ArrowDown } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

import { EASE } from '@/lib/motion'

export function HomeHero() {
  const reduce = useReducedMotion()

  const inner = (
    <div className="mx-auto max-w-4xl text-center">
      <p className="mb-6 text-sm font-medium tracking-[-0.01em] text-muted sm:text-[0.9375rem]">
        silasnetwin
      </p>
      <h1 className="display mx-auto max-w-[11ch]">
        Ich entwickle Software.
      </h1>
      <p className="body-lg mx-auto mt-7 max-w-xl">
        Apps, Experimente und digitale Produkte.
      </p>

      <div className="mt-12 flex justify-center">
        <a
          href="#projekte"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-ink hover:border-line-strong"
        >
          <span className="inline-block size-1.5 rounded-full bg-ink" aria-hidden="true" />
          Projekte
          <ArrowDown size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  )

  return (
    <section className="pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-52 lg:pb-28">
      <div className="shell">
        {reduce ? (
          inner
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {inner}
          </motion.div>
        )}
      </div>
    </section>
  )
}
