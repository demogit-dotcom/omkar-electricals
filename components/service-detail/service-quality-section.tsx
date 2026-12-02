type ServiceQualitySectionProps = {
  heading: string
  description: string
  points: string[]
}

export function ServiceQualitySection({ heading, description, points }: ServiceQualitySectionProps) {
  return (
    <section className="bg-background px-4 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold leading-snug text-[#8bc34a] md:text-3xl font-geist">{heading}</h2>
          <p className="max-w-md text-sm leading-relaxed text-gray-700 font-inter">{description}</p>
        </div>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {points.map((point) => (
            <li key={point} className="border-l-2 border-[#8bc34a] pl-4 text-sm text-gray-700 font-inter">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
