import Link from 'next/link'

const heroActions = [
  { label: 'Request a quote', href: '/contact' },
  { label: 'Tap to call', href: 'tel:+917721027474' },
  { label: 'Our services', href: '/services' },
  { label: 'Areas we serve', href: '/area-of-work' },
]

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-600 via-slate-700 to-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-36 md:px-8 md:pb-32 md:pt-44">
        <p className="mb-4 text-sm font-semibold text-slate-100 font-inter">Trusted Since 2001</p>
        <h1 className="mb-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl font-geist">
          Powering Your World
        </h1>
        <p className="mb-6 max-w-2xl text-lg leading-relaxed text-slate-200 font-inter">
          Delivering reliable electrical contracting solutions across Maharashtra since 2001, serving residential,
          commercial, industrial, government, and infrastructure sectors. With a strong focus on safety, quality
          workmanship, technical expertise, and timely project execution, we power projects with dependable
          electrical solutions built to last.
        </p>
        <p className="mb-10 text-xl font-semibold text-[#8bc34a] font-geist">
          Government License Electrical Contractors
        </p>
        <ul className="flex flex-wrap gap-3">
          {heroActions.map((action) => (
            <li key={action.label}>
              <Link
                href={action.href}
                className="inline-block rounded bg-[#8bc34a] px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition hover:opacity-90 font-inter"
              >
                {action.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
