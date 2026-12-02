import Link from 'next/link'

type FooterLink = {
  label: string
  href: string
}

const serviceLinks: FooterLink[] = [
  { label: 'Residential', href: '/services' },
  { label: 'Commercial', href: '/services' },
  { label: 'Industrial', href: '/services' },
  { label: 'Area of work', href: '/area-of-work' },
]

const storyLinks: FooterLink[] = [
  { label: 'About us', href: '/about' },
  { label: 'Our team', href: '/about' },
  { label: 'Careers', href: '/careers' },
]

const helpfulLinks: FooterLink[] = [
  { label: 'Project areas', href: '/area-of-work' },
  { label: 'All services', href: '/services' },
  { label: 'Request a quote', href: '/contact' },
]

const contactLinks: FooterLink[] = [
  { label: 'WhatsApp our team', href: 'https://wa.me/919209254245' },
  { label: '+91 77210 27474', href: 'tel:+917721027474' },
  { label: 'Visit our office', href: '/contact' },
]

const socialLinks = [
  { label: 'Facebook', short: 'f', href: '#' },
  { label: 'Instagram', short: 'ig', href: '#' },
  { label: 'LinkedIn', short: 'in', href: '#' },
]

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <ul className="mt-3 space-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-[15px] text-[#8bc34a] underline underline-offset-4 transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1c1c2e] font-inter text-white">
      <div className="grid gap-10 px-8 pb-10 pt-14 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-medium text-[#8bc34a]">Omkar Electricals</p>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-gray-300">
            Reliable electrical services for residential, commercial, industrial, and government projects across Maharashtra since 2001.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-block rounded bg-[#8bc34a] px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:opacity-90"
          >
            Learn more
          </Link>
        </div>

        <div className="space-y-8">
          <FooterColumn title="Services" links={serviceLinks} />
          <FooterColumn title="Our story" links={storyLinks} />
        </div>

        <div className="space-y-8">
          <FooterColumn title="Helpful links" links={helpfulLinks} />
          <div>
            <h3 className="text-base font-semibold text-white">Licensed electrical contractors</h3>
            <p className="mt-3 text-[15px] text-gray-300">Serving Maharashtra since 2001</p>
          </div>
        </div>

        <div className="space-y-8">
          <FooterColumn title="Contact" links={contactLinks} />
          <div>
            <h3 className="text-base font-semibold text-white">Stay connected</h3>
            <ul className="mt-3 flex gap-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#1c1c2e] transition hover:opacity-90"
                  >
                    {social.short}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-white/10 px-8 py-5 text-xs text-gray-400 md:flex-row md:items-center md:justify-between">
        <p>© Omkar Electricals {currentYear} · Government Licensed Electrical Contractor</p>
        <Link href="/contact" className="text-[#8bc34a] transition hover:underline">
          Contact and project enquiries
        </Link>
      </div>
    </footer>
  )
}
