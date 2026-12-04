const AUDIENCES = [
  {
    title: "Lens manufacturer",
    body: "Put factory stock and Rx capacity in front of shops under your brand.",
  },
  {
    title: "Regional wholesaler",
    body: "Give multi-city retailers one portal for blanks, coatings, and dispatch.",
  },
  {
    title: "Multi-plant group",
    body: "Standardize ordering across plants while keeping local fulfillment control.",
  },
] as const

export function AudienceSection() {
  return (
    <section className="w-full px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-xl">
          <h2 className="text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl">
            Built for optical brands that fulfill.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#AAB2C0]">
            If you already serve shops and want software that looks like yours, this is the fit.
          </p>
        </div>

        <div className="divide-y divide-white/6 border-y border-white/6">
          {AUDIENCES.map((item) => (
            <div
              key={item.title}
              className="grid gap-2 py-6 sm:grid-cols-[240px_1fr] sm:gap-10 sm:py-7"
            >
              <h3 className="text-base font-medium text-[#EAF0FA]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#AAB2C0] sm:text-base">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
