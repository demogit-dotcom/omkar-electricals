import Link from 'next/link'

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export function PageHero({ eyebrow, title, description, ctaLabel, ctaHref }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-600 via-slate-700 to-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-36 md:px-8 md:pb-28 md:pt-44">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-200 font-inter">{eyebrow}</p>
        <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight md:text-6xl font-geist">{title}</h1>
        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-200 font-inter">{description}</p>
        <Link
          href={ctaHref}
          className="inline-block rounded bg-[#8bc34a] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 font-inter"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  )
}
