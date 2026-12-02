import Link from 'next/link'

const highlights = [
  {
    title: 'Commercial solutions',
    description:
      'Electrical services for commercial buildings, industrial facilities, institutions and government.',
    linkLabel: 'Commercial work',
    href: '/services/commercial-installation',
  },
  {
    title: 'Emergency response',
    description:
      'Responsive electrical support to help diagnose faults and get essential systems running.',
    linkLabel: 'Contact us',
    href: '/contact',
  },
  {
    title: 'Qualified electricians',
    description:
      'Government-licensed electrical contractors delivering safe, dependable work across every project.',
    linkLabel: 'Residential work',
    href: '/services/residential-wiring',
  },
]

export function TrustedTeamSection() {
  return (
    <section className="bg-background px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-3xl font-semibold text-[#8bc34a] md:text-4xl font-geist">
          A trusted local electrical team
        </h2>
        <p className="mb-12 max-w-4xl text-base leading-relaxed text-gray-600 font-inter">
          Since 2001, Omkar Electricals has delivered safe, reliable electrical solutions for homes, businesses and
          major infrastructure projects. Our experienced team brings practical expertise, clear communication and a
          commitment to quality to every job.{' '}
          <strong className="font-semibold text-foreground">
            We put our clients first and offer dependable advice you can trust.
          </strong>
        </p>
        <ul className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <li key={item.title}>
              <article className="flex h-full gap-5 rounded-md border border-border bg-white p-5 shadow-sm">
                <div
                  role="img"
                  aria-label={`${item.title} photo`}
                  className="h-36 w-28 shrink-0 rounded bg-gradient-to-br from-slate-300 to-slate-400 sm:h-40 sm:w-32"
                />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg font-semibold text-[#8bc34a] font-geist">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600 font-inter">{item.description}</p>
                  <Link
                    href={item.href}
                    className="mt-auto w-fit border-b border-foreground pb-0.5 text-sm font-semibold uppercase text-foreground font-inter"
                  >
                    {item.linkLabel}
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <hr className="mt-16 border-border" />
      </div>
    </section>
  )
}
