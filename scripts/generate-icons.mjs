import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))

const variants = [
  { src: 'public/logo-light.png', suffix: '' },
  { src: 'public/logo-dark.png', suffix: '-dark' },
]

const targets = [
  { path: 'public/favicon-32', size: 32 },
  { path: 'public/apple-touch-icon', size: 180 },
  { path: 'public/icons/icon-192', size: 192 },
  { path: 'public/icons/icon-512', size: 512 },
]

await mkdir(`${root}/public/icons`, { recursive: true })

for (const variant of variants) {
  for (const target of targets) {
    const out = `${target.path}${variant.suffix}.png`
    await sharp(`${root}/${variant.src}`)
      .resize(target.size, target.size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(`${root}/${out}`)
    console.log(`wrote ${out}`)
  }
}
