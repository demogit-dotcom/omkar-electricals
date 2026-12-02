import Link from 'next/link'

export function AboutHero() {
  return (
    <section aria-labelledby="about-hero-heading" className="relative isolate overflow-hidden bg-[#2b3546] font-inter">
      {/* Placeholder background until the hero photo is provided */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,#3a4658_0%,#2b3546_55%,#18202e_100%)]"
      />
      <div className="mx-auto flex min-h-[560px] max-w-[1280px] flex-col justify-between gap-12 px-10 pb-16 pt-24 md:min-h-[700px]">
        <div className="max-w-5xl">
          <h1 id="about-hero-heading" className="text-4xl font-semibold leading-tight text-white md:text-[44px]">
            Locally owned, built on trust &amp; experience
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-gray-100">
            Omkar Electricals is a Government-Licensed Electrical Contractor providing reliable and professional electrical
            solutions across Maharashtra. With over two decades of experience, we specialize in electrical installation, wiring,
            cable laying, maintenance, testing, commissioning, and turnkey electrical projects for residential, commercial,
            industrial, institutional, and government sectors. Our experienced team combines technical expertise, quality
            workmanship, and safety-focused practices to deliver dependable solutions tailored to every project&apos;s requirements.
          </p>
        </div>
        <div>
          <Link
            href="/contact"
            className="inline-block rounded bg-[#8bc34a] px-8 py-3.5 text-sm font-medium tracking-wide text-white transition hover:opacity-90"
          >
            Meet our team
          </Link>
        </div>
      </div>
    </section>
  )
}
