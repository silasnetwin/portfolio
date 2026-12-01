import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))

const mark = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <rect width="80" height="80" rx="19" fill="#16130E"/>
  <path d="M52 27H35a9 9 0 0 0 0 18h10a9 9 0 0 1 0 18H28"
    fill="none" stroke="#F5F1E9" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="58" cy="22" r="4" fill="#D7F24F"/>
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
