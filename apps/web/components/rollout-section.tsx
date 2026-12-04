const STEPS = [
  {
    n: "01",
    title: "Brand setup",
    body: "Logo, accent, domain, and store listing identity for your portal.",
  },
  {
    n: "02",
    title: "Catalog",
    body: "Import products, power ranges, coatings, and live stock rules.",
  },
  {
    n: "03",
    title: "Shop onboard",
    body: "Invite retailers, set access, and train the counter workflow.",
  },
  {
    n: "04",
    title: "Go live",
    body: "Open ordering, cutoffs, and dispatch under your branded experience.",
  },
] as const

export function RolloutSection() {
  return (
    <section className="w-full border-y border-white/6 px-6 py-24 lg:px-8" id="rollout">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-xl">
          <h2 className="text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl">
            From brand setup to live shops.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#AAB2C0]">
            Four beats. No custom ERP project.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.n}
              className={`relative border-white/6 py-2 sm:px-5 sm:py-0 ${
                i < STEPS.length - 1 ? "sm:border-r" : ""
              } ${i > 0 ? "border-t sm:border-t-0" : ""}`}
            >
              <div className="font-mono text-xs text-[#F0A132]">{step.n}</div>
              <h3 className="mt-3 text-base font-medium text-[#EAF0FA]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#AAB2C0]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
