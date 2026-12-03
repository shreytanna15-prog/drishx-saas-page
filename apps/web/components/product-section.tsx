import * as React from "react"
import { Layers3, Store, Truck } from "lucide-react"

const CAPABILITIES = [
  {
    icon: Layers3,
    title: "Catalog and stock",
    copy: "Power-wise inventory, coatings, and Rx ranges shops can trust before they order.",
  },
  {
    icon: Store,
    title: "Shop accounts and orders",
    copy: "Onboard retailers, take counter orders on web and mobile, keep one synced shop account.",
  },
  {
    icon: Truck,
    title: "Dispatch and ops",
    copy: "Move batches from lab pick through QC and courier updates your team already runs.",
  },
] as const

export function ProductSection() {
  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12" id="product">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ PRODUCT ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            The wholesale stack shops already expect.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            Three surfaces. One engine. Built for optical wholesale, ready for your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#F0A132]/25 bg-[#0F1620] p-6 transition-all hover:border-[#F0A132]/45"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#F0A132] bg-[#0B0F14] text-[#F0A132] shadow-[0_0_18px_rgba(240,161,50,0.25)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#EAF0FA]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#AAB2C0]">{item.copy}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
