import { ServiceCard } from '@/components/services/service-card'
import { services } from '@/lib/services'

export function ServicesGrid() {
  return (
    <section className="bg-background px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
          <h2 className="text-2xl font-semibold leading-snug text-[#8bc34a] md:text-3xl font-geist">
            Electrical expertise from first call to completion
          </h2>
          <p className="text-base leading-relaxed text-gray-600 font-inter">
            Choose from our core electrical services below. Each project is supported by qualified contractors,
            careful planning and a strong commitment to safe, dependable workmanship.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
