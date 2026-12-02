import Link from 'next/link'
import type { ServiceDetail } from '@/lib/services'

type ServiceCardProps = {
  service: ServiceDetail
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-border bg-white">
      <div
        role="img"
        aria-label={`${service.title} photo`}
        className="aspect-[4/3] w-full bg-gradient-to-br from-slate-300 to-slate-400"
      />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl font-semibold text-[#8bc34a] font-geist">{service.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-gray-600 font-inter">{service.cardDescription}</p>
        <Link
          href={`/services/${service.slug}`}
          className="w-fit border-b border-foreground pb-0.5 text-sm font-semibold text-foreground font-inter"
        >
          Explore service
        </Link>
      </div>
    </article>
  )
}
