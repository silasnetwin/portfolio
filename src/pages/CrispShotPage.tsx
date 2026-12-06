import { ProductPage } from '@/components/product/ProductPage'
import { projects } from '@/data/projects'

export function CrispShotPage() {
  const project = projects.find((p) => p.slug === 'crispshot')
  if (!project) return null
  return <ProductPage project={project} />
}
