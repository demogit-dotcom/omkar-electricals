const steps = [
  {
    number: '01',
    title: 'Plan',
    description: 'Clear recommendations, practical scope and a reliable quote.',
  },
  {
    number: '02',
    title: 'Deliver',
    description: 'Skilled contractors and careful coordination on site.',
  },
  {
    number: '03',
    title: 'Support',
    description: 'Responsive service to keep your systems working safely.',
  },
]

export function ProcessSteps() {
  return (
    <section className="bg-background px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-semibold text-accent md:text-4xl font-geist">
            Complete electrical solutions
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 font-inter">
            From small repairs to complex installations, our team coordinates every detail to deliver safe and
            reliable electrical work.
          </p>
        </div>
        <ol className="grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="flex flex-col items-center gap-4 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#8bc34a] text-lg font-semibold text-accent font-geist">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-foreground font-geist">{step.title}</h3>
              <p className="max-w-xs text-sm leading-relaxed text-gray-600 font-inter">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
