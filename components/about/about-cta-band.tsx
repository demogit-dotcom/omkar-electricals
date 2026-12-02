export function AboutCtaBand() {
  return (
    <section aria-labelledby="about-cta-heading" className="bg-[#343a46] font-inter text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-10 py-16 md:flex-row md:items-center md:justify-between md:gap-16">
        <h2
          id="about-cta-heading"
          className="max-w-md text-3xl font-semibold leading-tight text-[#8bc34a] md:text-[34px]"
        >
          Talk to a local team you can trust
        </h2>
        <div className="max-w-xl">
          <p className="text-lg leading-relaxed text-gray-100">
            We coordinate electrical services for homes and businesses across Maharashtra. Tell us about your project and we
            will help you plan the next step.
          </p>
          <a
            href="tel:+917721027474"
            className="mt-6 inline-block rounded bg-[#8bc34a] px-8 py-3.5 text-sm font-medium tracking-wide text-white transition hover:opacity-90"
          >
            Call us today
          </a>
        </div>
      </div>
    </section>
  )
}
