import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/outfit/wght.css'
import '@/styles/theme.css'

import { CrispDockPage } from '@/pages/CrispDockPage'

const root = document.getElementById('root')
if (!root) throw new Error('Root element #root not found')

createRoot(root).render(
  <StrictMode>
    <CrispDockPage />
  </StrictMode>,
)
