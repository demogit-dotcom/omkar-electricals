import Link from 'next/link'

export function NoJobBanner() {
  return (
    <section className="bg-slate-700 px-4 py-14 text-white md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <h2 className="max-w-2xl text-3xl font-bold leading-snug md:text-4xl font-geist">
          No job is too big or small when Omkar Electricals comes to call.
        </h2>
        <Link
          href="/contact"
          className="inline-block self-start rounded bg-[#8bc34a] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 md:self-auto font-inter"
        >
          Talk to our team
        </Link>
      </div>
    </section>
  )
}
