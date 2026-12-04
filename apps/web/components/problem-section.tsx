const PROMISES = [
  {
    n: "01",
    title: "Shops need speed",
    body: "Counters want live stock and Rx ordering on web and mobile, under your brand.",
  },
  {
    n: "02",
    title: "Brands need control",
    body: "Your team runs catalog, accounts, dispatch, and ops in an admin panel that is yours.",
  },
  {
    n: "03",
    title: "DrishX is the layer",
    body: "Branded admin for your ops. Branded apps for your shops. No custom ERP project.",
  },
] as const

export function ProblemSection() {
  return (
    <section className="w-full border-y border-white/6 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-xl font-medium tracking-tight text-[#EAF0FA] sm:text-2xl lg:text-[28px] lg:leading-snug">
            Shops need apps. Brands need ops. Not a custom ERP.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#AAB2C0] sm:text-[15px]">
            Branded admin for your team. Web and mobile for your shops.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8 lg:gap-12">
          {PROMISES.map((item) => (
            <div key={item.n} className="border-t border-[#F0A132]/40 pt-5">
              <div className="font-mono text-[11px] tracking-wide text-[#F0A132]">{item.n}</div>
              <h3 className="mt-3 text-base font-medium text-[#EAF0FA] sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#AAB2C0]">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
