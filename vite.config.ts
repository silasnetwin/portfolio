import { fileURLToPath, URL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = dirname(fileURLToPath(import.meta.url))

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `VITE_BASE_PATH` exists so the same build can be served from a project
// subpath (e.g. https://silasnetwin.github.io/portfolio/) if the custom domain
// is ever removed. The production site uses "/".
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        sonabar: resolve(root, 'sonabar/index.html'),
        sonabarBrand: resolve(root, 'sonabar/brand/index.html'),
        crispshot: resolve(root, 'crispshot/index.html'),
        crispcalc: resolve(root, 'crispcalc/index.html'),
        crispdock: resolve(root, 'crispdock/index.html'),
        crisprun: resolve(root, 'crisprun/index.html'),
      },
    },
  },
})
