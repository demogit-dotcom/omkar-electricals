export function WeCareBanner() {
  return (
    <section className="bg-background px-4 pb-16 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <div
          role="img"
          aria-label="We care"
          className="flex h-64 items-center justify-center rounded-md bg-gradient-to-r from-slate-500 via-slate-400 to-slate-600 md:h-80"
        >
          <span aria-hidden="true" className="text-6xl font-black tracking-tight text-white/90 md:text-8xl font-geist">
            WE CARE
          </span>
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-lg leading-relaxed text-slate-700 font-inter">
          Delivering safe, efficient, and future ready electrical solutions for industrial, commercial, government,
          institutional and residential projects.
        </p>
      </div>
    </section>
  )
}
