import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))
const source = `${root}/public/logo.png`

const targets = [
  { path: 'public/favicon-32.png', size: 32 },
  { path: 'public/apple-touch-icon.png', size: 180 },
  { path: 'public/icons/icon-192.png', size: 192 },
  { path: 'public/icons/icon-512.png', size: 512 },
]

await mkdir(`${root}/public/icons`, { recursive: true })

for (const target of targets) {
  await sharp(source)
    .resize(target.size, target.size, { fit: 'cover' })
    .png()
    .toFile(`${root}/${target.path}`)
  console.log(`wrote ${target.path}`)
}
