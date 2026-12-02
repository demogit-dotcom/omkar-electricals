import Link from 'next/link'

type ServiceCardProps = {
  title: string
  description: string
}

export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded border border-gray-200 bg-white">
      {/* Placeholder image area until the service photos are provided */}
      <div aria-hidden="true" className="h-48 bg-[linear-gradient(135deg,#d7dbe2_0%,#aeb5c1_100%)]" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-[#7cb342]">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">{description}</p>
        <Link
          href="/services"
          className="mt-6 self-start text-[15px] font-semibold text-[#1c1c2e] underline underline-offset-4 transition hover:text-[#7cb342]"
        >
          Explore service
        </Link>
      </div>
    </article>
  )
}
