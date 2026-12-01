import { motion } from 'motion/react'
import { ArrowDownRight } from 'lucide-react'

import { site } from '@/data/site'
import { EASE } from '@/lib/motion'

import { Button } from '../ui/Button'
import { DisciplineMarquee } from '../ui/DisciplineMarquee'
import { GitHubIcon } from '../ui/GitHubIcon'
import { HeroPanel } from '../ui/HeroPanel'

const headline = [
  <>Building things</>,
  <>
    for the <span className="highlight">digital</span>
  </>,
  <>world.</>,
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
}

const line = {
  hidden: { y: '108%' },
  show: { y: '0%', transition: { duration: 0.85, ease: EASE } },
}

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export function Hero() {
  const year = new Date().getFullYear()

  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <div className="shell pt-28 sm:pt-32 lg:pt-36">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fade}
          className="label text-ink-3 flex flex-wrap items-center justify-between gap-3"
        >
          <span>Portfolio — {year}</span>
          <span className="flex items-center gap-2">
            <span className="bg-lime-deep size-1.5 rounded-full" aria-hidden="true" />
            Developer / Digital Creator
          </span>
        </motion.div>

        <div className="mt-10 grid items-end gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <motion.h1
              id="hero-title"
              className="display"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {headline.map((text, index) => (
                <span
                  key={index}
                  className="-mb-[0.07em] block overflow-hidden pb-[0.07em] last:mb-0"
                >
                  <motion.span className="block" variants={line}>
                    {text}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={fade}
              transition={{ delay: 0.45 }}
              className="lede text-ink-2 mt-7 max-w-[54ch]"
            >
              I’m Silas — a young developer and digital creator building across the web, games and
              the systems behind them. I like taking an idea from a blank folder to something that
              actually runs.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fade}
              transition={{ delay: 0.55 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button
                href="#work"
                size="lg"
                icon={<ArrowDownRight className="size-4" aria-hidden="true" />}
              >
                Explore projects
              </Button>
              <Button
                href={site.github.url}
                variant="secondary"
                size="lg"
                target="_blank"
                rel="noreferrer noopener"
                icon={<GitHubIcon className="size-4" />}
              >
                GitHub
              </Button>
            </motion.div>

            <motion.p
              initial="hidden"
              animate="show"
              variants={fade}
              transition={{ delay: 0.65 }}
              className="label text-ink-3 mt-10 flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              {['Full-stack', 'Game development', 'Self-hosting', 'Design'].map((item, index) => (
                <span key={item} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-line">
                      ·
                    </span>
                  ) : null}
                  <span>{item}</span>
                </span>
              ))}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
            className="lg:col-span-4"
          >
            <HeroPanel />
          </motion.div>
        </div>
      </div>

      <div className="mt-24 sm:mt-32">
        <DisciplineMarquee />
      </div>
    </section>
  )
}
