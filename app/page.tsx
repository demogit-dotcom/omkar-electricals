import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/home/hero-section'
import { ServicesOverview } from '@/components/home/services-overview'
import { CtaBanner } from '@/components/home/cta-banner'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesOverview />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
