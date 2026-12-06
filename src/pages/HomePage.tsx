import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HomeHero } from '@/components/home/HomeHero'
import { FeaturedProjects } from '@/components/home/FeaturedProjects'
import { AboutSection } from '@/components/home/AboutSection'

export function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HomeHero />
        <FeaturedProjects />
        <AboutSection />
      </main>
      <Footer />
    </>
  )
}
