type ServiceOfferingsSectionProps = {
  heading: string
  description: string
  items: string[]
}

export function ServiceOfferingsSection({ heading, description, items }: ServiceOfferingsSectionProps) {
  return (
    <section className="border-b border-border bg-background px-4 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-[#8bc34a] md:text-3xl font-geist">{heading}</h2>
          <p className="max-w-md text-sm leading-relaxed text-gray-700 font-inter">{description}</p>
        </div>
        <ul className="list-disc space-y-4 pl-5 text-base text-gray-700 marker:text-[#8bc34a] font-inter">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
