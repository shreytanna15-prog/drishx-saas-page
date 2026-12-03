import * as React from "react"

export function ProblemSection() {
  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading mb-6 text-3xl font-normal tracking-tight text-[#EAF0FA] sm:text-4xl lg:text-5xl">
            Shops need ordering. You should not have to build an ERP.
          </h2>
          <p className="mb-12 text-base leading-relaxed text-[#AAB2C0] sm:text-lg">
            Optical brands already run factories, catalogs, and couriers. DrishX is the branded
            software layer that puts live stock and Rx ordering in every shop account, without a
            custom build.
          </p>
          <div className="grid grid-cols-1 gap-8 text-left sm:grid-cols-3">
            {[
              {
                title: "Shops need speed",
                body: "Counters want power entry, live blanks, and dispatch tracking on phone and desktop.",
              },
              {
                title: "Brands need control",
                body: "Your catalog, pricing rules, cutoffs, and fulfillment stay under your operations team.",
              },
              {
                title: "DrishX is the layer",
                body: "White-label web, mobile, and admin so the experience reads as your platform.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="mb-2 text-base font-semibold text-[#EAF0FA]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#AAB2C0]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
