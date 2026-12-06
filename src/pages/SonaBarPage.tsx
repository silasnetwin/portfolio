import { ProductPage } from '@/components/product/ProductPage'
import { projects } from '@/data/projects'

export function SonaBarPage() {
  const project = projects.find((p) => p.slug === 'sonabar')
  if (!project) return null
  return <ProductPage project={project} productBrand extraCta={{ label: 'Brand Kit', href: '/sonabar/brand/' }} />
}
