import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { ServicesGrid } from '@/components/services/services-grid'
import { CtaQuoteBand } from '@/components/cta-quote-band'

export const metadata: Metadata = {
  title: 'Our Electrical Services - Omkar Electricals',
  description:
    'Explore our electrical services including residential wiring, commercial installation, industrial electrical work, maintenance, turnkey projects and safety compliance.',
}

export default function Services() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Omkar Electricals · Maharashtra"
          title="Electrical services built around your needs"
          description="Reliable electrical contracting for homes, businesses, industrial facilities and infrastructure projects."
          ctaLabel="Get in touch"
          ctaHref="/contact"
        />
        <ServicesGrid />
        <CtaQuoteBand />
      </main>
      <Footer />
    </>
  )
}
