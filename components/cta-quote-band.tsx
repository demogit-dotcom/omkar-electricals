import Link from 'next/link'

export function CtaQuoteBand() {
  return (
    <section className="bg-slate-700 px-4 py-14 text-white md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="mb-3 text-3xl font-semibold md:text-4xl font-geist">Ready to discuss your project?</h2>
          <p className="text-lg text-slate-200 font-inter">
            Get practical advice and a tailored quote from our electrical team.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-block self-start rounded bg-[#8bc34a] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 md:self-auto font-inter"
        >
          Request a quote
        </Link>
      </div>
    </section>
  )
}
