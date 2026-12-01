import { useEffect, useState } from 'react'

/**
 * Tracks which section currently occupies the reading area.
 * The ids are passed as a stable string key so callers don't have to memoise
 * their array.
 */
export function useActiveSection(ids: readonly string[]): string {
  const key = ids.join('|')
  // Start with nothing active: at the top of the page the reader is in the
  // hero, not in the first nav target.
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActive(visible[0].target.id)
          return
        }

        // Nothing is in the reading band. Clear the highlight when the reader
        // is back in the hero; otherwise keep the last section active.
        const first = sections[0]
        if (first && window.scrollY < first.offsetTop - window.innerHeight * 0.3) {
          setActive('')
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [key])

  return active
}
