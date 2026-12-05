import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))

// Temporarily paused: the previous light/dark portfolio logo icons remain on disk,
// but are no longer referenced by the HTML or manifest while the mascot is in use.
const mascotSource = 'public/images/sonabar/brand/mascot.png'

const targets = [
  { path: 'public/icons/mascot-32', size: 32 },
  { path: 'public/icons/mascot-180', size: 180 },
  { path: 'public/icons/mascot-192', size: 192 },
  { path: 'public/icons/mascot-512', size: 512 },
]

await mkdir(`${root}/public/icons`, { recursive: true })

for (const target of targets) {
  const out = `${target.path}.png`
  await sharp(`${root}/${mascotSource}`)
    .resize(target.size, target.size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(`${root}/${out}`)
  console.log(`wrote ${out}`)
}
