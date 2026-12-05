import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/outfit/wght.css'
import '@/styles/theme.css'

import { SonaBarBrandPage } from '@/pages/SonaBarBrandPage'

const root = document.getElementById('root')
if (!root) throw new Error('Root element #root not found')

createRoot(root).render(
  <StrictMode>
    <SonaBarBrandPage />
  </StrictMode>,
)
