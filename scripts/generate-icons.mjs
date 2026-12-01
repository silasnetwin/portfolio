import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))

// Logo mark: black S with a small dot below, white background.
const mark = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="white"/>
  <path d="M42 17.5H25.5C21.3579 17.5 18 20.8579 18 25C18 29.1421 21.3579 32.5 25.5 32.5H38.5C42.6421 32.5 46 35.8579 46 40C46 44.1421 42.6421 47.5 38.5 47.5H22" stroke="#171719" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="32" cy="54.5" r="2.7" fill="#171719"/>
</svg>`

const targets = [
  { path: 'public/favicon-32.png', size: 32 },
  { path: 'public/apple-touch-icon.png', size: 180 },
  { path: 'public/icons/icon-192.png', size: 192 },
  { path: 'public/icons/icon-512.png', size: 512 },
]

await mkdir(`${root}/public/icons`, { recursive: true })

for (const target of targets) {
  await sharp(Buffer.from(mark))
    .resize(target.size, target.size)
    .png()
    .toFile(`${root}/${target.path}`)
  console.log(`wrote ${target.path}`)
}
