import Link from 'next/link'

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-heading" className="bg-[#343a46] font-inter text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-10 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="cta-heading" className="text-3xl font-semibold leading-tight">
            Ready to discuss your project?
          </h2>
          <p className="mt-3 text-lg text-gray-200">
            Get practical advice and a tailored quote from our electrical team.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-block shrink-0 rounded bg-[#8bc34a] px-8 py-3.5 text-sm font-medium uppercase tracking-wide text-white transition hover:opacity-90"
        >
          Request a quote
        </Link>
      </div>
    </section>
  )
}
