import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AboutHero } from '@/components/about/about-hero'
import { TrustedPartnerSection } from '@/components/about/trusted-partner-section'
import { HighlightsGrid } from '@/components/about/highlights-grid'
import { AboutCtaBand } from '@/components/about/about-cta-band'

export const metadata = {
  title: 'About Omkar Electricals - Locally Owned, Built on Trust & Experience',
  description: 'Learn about Omkar Electricals, a government-licensed electrical contractor serving Maharashtra since 2001.',
}

export default function About() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <TrustedPartnerSection />
        <HighlightsGrid />
        <AboutCtaBand />
      </main>
      <Footer />
    </>
  )
}
