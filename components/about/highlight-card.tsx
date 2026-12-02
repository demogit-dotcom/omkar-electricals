import Link from 'next/link'

type HighlightCardProps = {
  title: string
  description: string
  linkLabel: string
  href: string
}

export function HighlightCard({ title, description, linkLabel, href }: HighlightCardProps) {
  return (
    <article className="flex flex-col gap-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:flex-row">
      {/* Placeholder image until the photo is provided */}
      <div
        aria-hidden="true"
        className="h-48 w-full shrink-0 rounded-md bg-[linear-gradient(115deg,#cfd4dc_0%,#aab1bf_100%)] sm:h-[200px] sm:w-[158px]"
      />
      <div className="flex min-w-0 flex-col">
        <h3 className="text-lg font-semibold leading-snug text-[#8bc34a]">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">{description}</p>
        <Link
          href={href}
          className="mt-5 self-start border-b-2 border-[#8bc34a] pb-0.5 text-sm font-semibold text-gray-900 transition hover:opacity-80"
        >
          {linkLabel}
        </Link>
      </div>
    </article>
  )
}
