import * as React from "react"
import { Factory, Network, Building2 } from "lucide-react"

const AUDIENCES = [
  {
    icon: Factory,
    title: "Lens manufacturer",
    body: "Put factory stock and Rx capacity in front of shops under your brand.",
  },
  {
    icon: Network,
    title: "Regional wholesaler",
    body: "Give multi-city retailers one portal for blanks, coatings, and dispatch.",
  },
  {
    icon: Building2,
    title: "Multi-plant group",
    body: "Standardize ordering across plants while keeping local fulfillment control.",
  },
] as const

export function AudienceSection() {
  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ WHO IT IS FOR ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            Built for optical brands that fulfill.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            If you already serve shops and want software that looks like yours, this is the fit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {AUDIENCES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/8 bg-[#0F1620] p-6 transition-all hover:border-[#F0A132]/40"
              >
                <Icon className="mb-4 h-5 w-5 text-[#F0A132]" />
                <h3 className="mb-2 text-base font-semibold text-[#EAF0FA]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#AAB2C0]">{item.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
