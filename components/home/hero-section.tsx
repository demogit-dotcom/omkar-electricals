import Link from 'next/link'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-[#4a5160] font-inter">
      {/* Placeholder background until the hero photo is provided */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,#2b3140_0%,#4b5263_50%,#353b4b_100%)]"
      />
      <div className="mx-auto max-w-[1280px] px-10 pb-14 pt-20">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-200">
          Omkar Electricals · Maharashtra
        </p>
        <h1
          id="hero-heading"
          className="mt-4 max-w-4xl text-4xl font-semibold leading-tight text-white md:text-[52px] md:leading-[1.15]"
        >
          Electrical services built around your needs
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-100">
          Reliable electrical contracting for homes, businesses, industrial facilities and infrastructure projects.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded bg-[#8bc34a] px-8 py-3.5 text-sm font-medium uppercase tracking-wide text-white transition hover:opacity-90"
        >
          Get in touch
        </Link>
      </div>
    </section>
  )
}
