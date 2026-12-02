import { ServiceCard } from '@/components/home/service-card'

const services = [
  {
    title: 'Residential Wiring',
    description: 'Safe and efficient electrical solutions for your home',
  },
  {
    title: 'Commercial Installation',
    description: 'Professional electrical systems for businesses',
  },
  {
    title: 'Industrial Electrical Work',
    description: 'Heavy-duty electrical systems for industrial operations',
  },
  {
    title: 'Maintenance & Repair',
    description: 'Keep your electrical systems running reliably',
  },
  {
    title: 'Turnkey Projects',
    description: 'Complete electrical solutions from concept to completion',
  },
  {
    title: 'Safety Compliance',
    description: 'Ensure your systems meet all electrical safety standards',
  },
]

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-heading" className="bg-[#fafafa] font-inter">
      <div className="mx-auto max-w-[1280px] px-10 py-20">
        <div className="grid gap-8 md:grid-cols-[2fr_3fr] md:items-start">
          <h2 id="services-heading" className="text-2xl font-semibold leading-snug text-[#7cb342]">
            Electrical expertise from first call to completion
          </h2>
          <p className="text-base leading-relaxed text-gray-600">
            Choose from our core electrical services below. Each project is supported by qualified contractors, careful planning and a strong commitment to safe, dependable workmanship.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} title={service.title} description={service.description} />
          ))}
        </div>
      </div>
    </section>
  )
}
