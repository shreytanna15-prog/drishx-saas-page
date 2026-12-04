"use client"

import * as React from "react"

type AudienceId =
  | "manufacturer"
  | "wholesaler"
  | "group"
  | "lab"
  | "distributor"
  | "exporter"
  | "chain"

type Audience = {
  id: AudienceId
  tab: string
  status: string
  frameTitle: string
  frameSub: string
  props: { label: string; value: string }[]
  notes: string[]
}

const AUDIENCES: Audience[] = [
  {
    id: "manufacturer",
    tab: "Manufacturers",
    status: "Fit",
    frameTitle: "Plant to branded shop portal",
    frameSub: "Factory stock and Rx capacity sold under your name.",
    props: [
      { label: "Surface", value: "Your portal · web + mobile" },
      { label: "Catalog", value: "Live matrix from plant stock" },
      { label: "Shops", value: "Retailers order under your brand" },
      { label: "Ops", value: "Brand admin · pick, QC, dispatch" },
      { label: "Sync", value: "Orders land in your plant queue" },
    ],
    notes: [
      "Best when you already fulfill blanks or Rx to shops",
      "DrishX stays invisible on the shop-facing side",
    ],
  },
  {
    id: "wholesaler",
    tab: "Wholesalers",
    status: "Fit",
    frameTitle: "Hub to multi-city counters",
    frameSub: "One ordering system for retailers across your region.",
    props: [
      { label: "Surface", value: "One portal · all cities" },
      { label: "Accounts", value: "Shared shop login" },
      { label: "Catalog", value: "Blanks, coatings, live availability" },
      { label: "Ops", value: "Hub credit, cutoff, courier" },
      { label: "Sync", value: "Counter and floor stay on one ticket" },
    ],
    notes: [
      "Best for regional hubs serving many optical shops",
      "Credit and dispatch stay with your team",
    ],
  },
  {
    id: "group",
    tab: "Multi-plant",
    status: "Fit",
    frameTitle: "Group brand, local plants",
    frameSub: "One shop experience. Fulfillment stays per plant.",
    props: [
      { label: "Surface", value: "Shared brand for shops" },
      { label: "Plants", value: "Local stock and dispatch rules" },
      { label: "Catalog", value: "Group range with plant overrides" },
      { label: "Ops", value: "Group admin on one stack" },
      { label: "Sync", value: "Orders route to the right plant" },
    ],
    notes: [
      "Best when several plants share one wholesale brand",
      "No custom ERP project to standardize ordering",
    ],
  },
  {
    id: "lab",
    tab: "Rx labs",
    status: "Fit",
    frameTitle: "Lab capacity in front of shops",
    frameSub: "Rx jobs and coatings ordered under your lab brand.",
    props: [
      { label: "Surface", value: "Branded lab portal" },
      { label: "Catalog", value: "Rx ranges, coatings, SLAs" },
      { label: "Shops", value: "Job tickets from the counter" },
      { label: "Ops", value: "Lab queue · QC · return" },
      { label: "Sync", value: "Status updates back to the shop" },
    ],
    notes: [
      "Best for coating and Rx labs that serve retail accounts",
      "Shops track jobs without calling the lab floor",
    ],
  },
  {
    id: "distributor",
    tab: "Distributors",
    status: "Fit",
    frameTitle: "Stockist network under your brand",
    frameSub: "Distribute branded stock ordering to your retail map.",
    props: [
      { label: "Surface", value: "Branded ordering apps" },
      { label: "Catalog", value: "Stock lines and packs" },
      { label: "Network", value: "Shops and sub-stockists" },
      { label: "Ops", value: "Allocation and dispatch" },
      { label: "Sync", value: "Live stock before the order lands" },
    ],
    notes: [
      "Best when you already move stock through a shop network",
      "Your brand stays on every ordering surface",
    ],
  },
  {
    id: "exporter",
    tab: "Exporters",
    status: "Fit",
    frameTitle: "Export brand for overseas shops",
    frameSub: "Give international buyers a branded portal for stock and Rx.",
    props: [
      { label: "Surface", value: "Branded export portal" },
      { label: "Catalog", value: "Export ranges and pack rules" },
      { label: "Buyers", value: "Overseas shops and partners" },
      { label: "Ops", value: "Export docs · dispatch · tracking" },
      { label: "Sync", value: "One queue for outbound orders" },
    ],
    notes: [
      "Best when export accounts need self-serve ordering",
      "Your brand stays on the buyer-facing experience",
    ],
  },
  {
    id: "chain",
    tab: "Retail chains",
    status: "Fit",
    frameTitle: "Chain counters on your wholesale stack",
    frameSub: "Multi-store optical groups ordering from your branded catalog.",
    props: [
      { label: "Surface", value: "Brand portal for every store" },
      { label: "Accounts", value: "Store-level shop logins" },
      { label: "Catalog", value: "Negotiated range and stock" },
      { label: "Ops", value: "Central billing · store dispatch" },
      { label: "Sync", value: "Orders tagged by store location" },
    ],
    notes: [
      "Best when a retail group buys from you at volume",
      "Each store orders; you keep one wholesale brand",
    ],
  },
]

const DEFAULT = AUDIENCES[0] as Audience

export function AudienceSection() {
  const [activeId, setActiveId] = React.useState<AudienceId>(DEFAULT.id)
  const active = AUDIENCES.find((a) => a.id === activeId) ?? DEFAULT

  return (
    <section className="w-full border-y border-white/6 px-6 py-20 lg:px-8" id="audience">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-xl font-medium tracking-tight text-[#EAF0FA] sm:text-2xl lg:text-[28px] lg:leading-snug">
            Built for optical brands that fulfill.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#AAB2C0] sm:text-[15px]">
            Same engine. Different operating shape.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-x-0 gap-y-1 border-b border-white/8"
          role="tablist"
          aria-label="Buyer type"
        >
          {AUDIENCES.map((item) => {
            const selected = item.id === activeId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={`relative px-2.5 py-3 text-sm font-medium transition-colors sm:px-3.5 ${
                  selected ? "text-[#EAF0FA]" : "text-[#AAB2C0] hover:text-[#EAF0FA]"
                }`}
              >
                {item.tab}
                {selected ? (
                  <span className="absolute inset-x-1.5 -bottom-px h-0.5 rounded-full bg-[#F0A132] sm:inset-x-2.5" />
                ) : null}
              </button>
            )
          })}
        </div>

        <div className="mx-auto mt-8 max-w-4xl" role="tabpanel" key={active.id}>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0F1620] shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <div className="flex justify-center border-b border-white/6 py-2.5" aria-hidden>
              <span className="h-1 w-10 rounded-full bg-white/15" />
            </div>

            <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="px-5 py-5 sm:px-6 lg:border-r lg:border-white/6 lg:py-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#F0A132]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#F0A132]">
                    {active.status}
                  </span>
                  <span className="font-mono text-[10px] tracking-wide text-[#AAB2C0]">
                    {active.tab}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-medium tracking-tight text-[#EAF0FA] sm:text-xl">
                  {active.frameTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#AAB2C0]">{active.frameSub}</p>

                <div className="mt-5 overflow-hidden rounded-lg border border-white/8 bg-[#0B0F14]">
                  {active.props.map((prop, i) => (
                    <div
                      key={prop.label}
                      className={`grid grid-cols-[96px_1fr] gap-3 px-3.5 py-3 sm:grid-cols-[120px_1fr] ${
                        i > 0 ? "border-t border-white/6" : ""
                      }`}
                    >
                      <span className="text-[12px] text-[#AAB2C0]">{prop.label}</span>
                      <span className="text-[12px] font-medium text-[#EAF0FA] sm:text-[13px]">
                        {prop.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/6 bg-[#0B0F14]/50 px-5 py-5 sm:px-6 lg:border-t-0 lg:py-6">
                <div className="font-mono text-[10px] tracking-wide text-[#AAB2C0]">
                  WHY THIS FITS
                </div>
                <ul className="mt-4 space-y-4">
                  {active.notes.map((note) => (
                    <li key={note} className="flex gap-3 text-sm leading-relaxed text-[#AAB2C0]">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F0A132]"
                        aria-hidden
                      />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
