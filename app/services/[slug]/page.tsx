import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { ServiceEnquirySection } from '@/components/service-detail/service-enquiry-section'
import { ServiceOfferingsSection } from '@/components/service-detail/service-offerings-section'
import { ServiceQualitySection } from '@/components/service-detail/service-quality-section'
import { getServiceBySlug, services } from '@/lib/services'

type ServicePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return { title: 'Service not found - Omkar Electricals' }
  }

  return {
    title: `${service.title} - Omkar Electricals`,
    description: service.cardDescription,
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Omkar Electricals · Maharashtra"
          title={service.heroTitle}
          description={service.cardDescription}
          ctaLabel="Get in touch"
          ctaHref="/contact"
        />
        <ServiceEnquirySection heading={service.enquiryHeading} paragraphs={service.enquiryParagraphs} />
        <ServiceOfferingsSection
          heading={service.offeringsHeading}
          description={service.offeringsDescription}
          items={service.offerings}
        />
        <ServiceQualitySection
          heading={service.qualityHeading}
          description={service.qualityDescription}
          points={service.qualityPoints}
        />
      </main>
      <Footer />
    </>
  )
}
