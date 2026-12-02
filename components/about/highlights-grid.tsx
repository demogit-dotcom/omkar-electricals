import { HighlightCard } from '@/components/about/highlight-card'

const highlights = [
  {
    title: 'Qualified electricians',
    description:
      'Our licensed electrical contractors bring proven technical knowledge and careful workmanship to every job.',
    linkLabel: 'Residential services',
    href: '/services',
  },
  {
    title: 'Reliable advice',
    description:
      'We listen, explain your options clearly and help you make confident decisions about your electrical needs.',
    linkLabel: 'Contact our team',
    href: '/contact',
  },
  {
    title: 'Commercial solutions',
    description:
      'From planned installations to ongoing maintenance, we support businesses and major project teams.',
    linkLabel: 'Commercial work',
    href: '/services',
  },
  {
    title: 'Specialist services',
    description:
      'Our team works across electrical installation, inspection, maintenance and infrastructure projects.',
    linkLabel: 'View services',
    href: '/services',
  },
  {
    title: 'Responsive support',
    description:
      'We coordinate projects with clear communication and a focus on keeping essential systems operating.',
    linkLabel: 'Get in touch',
    href: '/contact',
  },
  {
    title: 'Safety focused',
    description:
      'We take compliance and safe working practices seriously, from the first site visit to project handover.',
    linkLabel: 'Our approach',
    href: '/services',
  },
]

export function HighlightsGrid() {
  return (
    <section aria-label="Our strengths" className="bg-[#f7f7f7] py-16 font-inter md:py-20">
      <div className="mx-auto grid max-w-[1280px] gap-6 px-10 md:grid-cols-2 lg:grid-cols-3">
        {highlights.map((highlight) => (
          <HighlightCard key={highlight.title} {...highlight} />
        ))}
      </div>
    </section>
  )
}
