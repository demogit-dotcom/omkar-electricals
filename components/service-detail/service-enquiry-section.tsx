import Link from 'next/link'

type ServiceEnquirySectionProps = {
  heading: string
  paragraphs: string[]
}

export function ServiceEnquirySection({ heading, paragraphs }: ServiceEnquirySectionProps) {
  return (
    <section className="border-b border-border bg-background px-4 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col items-start gap-8">
          <h2 className="text-2xl font-semibold leading-snug text-[#8bc34a] md:text-3xl font-geist">{heading}</h2>
          <Link
            href="/contact"
            className="rounded bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 font-inter"
          >
            Submit enquiry or book
          </Link>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-gray-700 font-inter">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
