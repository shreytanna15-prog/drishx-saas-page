"use client"

import * as React from "react"
import { Search, ShoppingCart } from "lucide-react"

const POINTS = [
  {
    title: "Live stock at the counter",
    body: "Shops see blanks and coatings that are actually available before they place the order.",
  },
  {
    title: "Rx and stock in one flow",
    body: "Power, index, and coating on the same ticket. No WhatsApp follow-ups for missing specs.",
  },
  {
    title: "Lands in your ops queue",
    body: "Every shop order hits your branded admin for pick, QC, and dispatch.",
  },
] as const

const CATALOG = [
  { name: "1.56 HC", stock: "842", tone: "ok" as const },
  { name: "1.61 Blue-Cut", stock: "214", tone: "ok" as const },
  { name: "1.67 Progressive", stock: "38", tone: "low" as const },
  { name: "Polarized Grey", stock: "0", tone: "oos" as const },
]

type Mode = "rx" | "stock"

export function ProductSection() {
  const [mode, setMode] = React.useState<Mode>("rx")

  return (
    <section className="w-full px-6 py-24 lg:px-8" id="product">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-[#EAF0FA] sm:text-3xl lg:text-[32px] lg:leading-snug">
              Built for the optical counter.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#AAB2C0] sm:text-[15px]">
              Your shops order on web and mobile under your brand. Fast enough for a busy counter,
              accurate enough for your warehouse.
            </p>

            <ul className="mt-10 space-y-6">
              {POINTS.map((point) => (
                <li key={point.title} className="border-t border-white/8 pt-5">
                  <h3 className="text-sm font-medium text-[#EAF0FA] sm:text-base">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#AAB2C0]">{point.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F1620] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
              {/* Browser chrome */}
              <div className="flex items-center gap-3 border-b border-white/6 bg-[#0B0F14] px-3 py-2.5">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-white/8 bg-[#0F1620] px-3 py-1.5">
                  <Search className="h-3 w-3 shrink-0 text-[#AAB2C0]" />
                  <span className="truncate font-mono text-[11px] text-[#AAB2C0]">
                    order.partnerlens.com
                  </span>
                </div>
              </div>

              {/* Shop app header */}
              <div className="flex items-center justify-between border-b border-white/6 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F0A132] text-[11px] font-bold text-[#0B0F14]">
                    PL
                  </div>
                  <div>
                    <div className="text-[13px] font-medium text-[#EAF0FA]">Partner Lens Co.</div>
                    <div className="font-mono text-[10px] text-[#AAB2C0]">City Eye Care · credit open</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-white/8 bg-[#0B0F14] px-2.5 py-1.5">
                  <ShoppingCart className="h-3.5 w-3.5 text-[#F0A132]" />
                  <span className="font-mono text-[11px] text-[#EAF0FA]">3</span>
                </div>
              </div>

              <div className="grid gap-0 sm:grid-cols-[1fr_0.95fr]">
                {/* Catalog column */}
                <div className="border-b border-white/6 p-4 sm:border-b-0 sm:border-r">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[11px] font-medium tracking-wide text-[#AAB2C0]">
                      Catalog
                    </span>
                    <span className="font-mono text-[10px] text-[#34D399]">Live</span>
                  </div>
                  <div className="space-y-2">
                    {CATALOG.map((item) => (
                      <div
                        key={item.name}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2.5 ${
                          item.tone === "oos"
                            ? "border-white/5 bg-[#0B0F14]/60 opacity-55"
                            : item.name === "1.56 HC"
                              ? "border-[#F0A132]/35 bg-[#F0A132]/8"
                              : "border-white/6 bg-[#0B0F14]"
                        }`}
                      >
                        <span className="text-[12px] font-medium text-[#EAF0FA]">{item.name}</span>
                        <span
                          className={`font-mono text-[10px] ${
                            item.tone === "ok"
                              ? "text-[#34D399]"
                              : item.tone === "low"
                                ? "text-[#F0A132]"
                                : "text-[#AAB2C0]"
                          }`}
                        >
                          {item.tone === "oos" ? "OOS" : item.stock}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order ticket */}
                <div className="p-4">
                  <div className="mb-3 flex items-center gap-1 rounded-lg border border-white/8 bg-[#0B0F14] p-1">
                    <button
                      type="button"
                      onClick={() => setMode("rx")}
                      className={`flex-1 rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                        mode === "rx"
                          ? "bg-[#F0A132] text-[#0B0F14]"
                          : "text-[#AAB2C0] hover:text-[#EAF0FA]"
                      }`}
                    >
                      Rx order
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("stock")}
                      className={`flex-1 rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                        mode === "stock"
                          ? "bg-[#F0A132] text-[#0B0F14]"
                          : "text-[#AAB2C0] hover:text-[#EAF0FA]"
                      }`}
                    >
                      Stock order
                    </button>
                  </div>

                  {mode === "rx" ? (
                    <div className="space-y-3">
                      <div className="rounded-lg border border-white/6 bg-[#0B0F14] p-3">
                        <div className="mb-2 text-[10px] font-medium tracking-wide text-[#AAB2C0]">
                          Right eye
                        </div>
                        <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
                          <div>
                            <div className="text-[#AAB2C0]">SPH</div>
                            <div className="mt-0.5 text-[#EAF0FA]">-2.25</div>
                          </div>
                          <div>
                            <div className="text-[#AAB2C0]">CYL</div>
                            <div className="mt-0.5 text-[#EAF0FA]">-0.75</div>
                          </div>
                          <div>
                            <div className="text-[#AAB2C0]">AXIS</div>
                            <div className="mt-0.5 text-[#EAF0FA]">180</div>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-lg border border-white/6 bg-[#0B0F14] p-3">
                        <div className="flex items-center justify-between text-[12px]">
                          <span className="text-[#AAB2C0]">Lens</span>
                          <span className="font-medium text-[#EAF0FA]">1.56 HC</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[12px]">
                          <span className="text-[#AAB2C0]">Coating</span>
                          <span className="font-medium text-[#EAF0FA]">HC + Blue</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[12px]">
                          <span className="text-[#AAB2C0]">Qty</span>
                          <span className="font-mono text-[#EAF0FA]">1 pair</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#F0A132]/30 bg-[#F0A132]/10 px-3 py-2.5">
                        <span className="text-[12px] text-[#EAF0FA]">Ready to place</span>
                        <span className="font-mono text-[12px] font-medium text-[#F0A132]">
                          ₹1,840
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="rounded-lg border border-white/6 bg-[#0B0F14] p-3">
                        <div className="text-[10px] font-medium tracking-wide text-[#AAB2C0]">
                          Stock lines
                        </div>
                        <div className="mt-3 space-y-2">
                          {[
                            { sku: "1.56 HC · -2.00", qty: "12" },
                            { sku: "1.56 HC · -2.25", qty: "8" },
                            { sku: "1.61 Blue-Cut · Plano", qty: "4" },
                          ].map((line) => (
                            <div
                              key={line.sku}
                              className="flex items-center justify-between text-[12px]"
                            >
                              <span className="text-[#EAF0FA]">{line.sku}</span>
                              <span className="font-mono text-[#AAB2C0]">×{line.qty}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#F0A132]/30 bg-[#F0A132]/10 px-3 py-2.5">
                        <span className="text-[12px] text-[#EAF0FA]">Batch ready</span>
                        <span className="font-mono text-[12px] font-medium text-[#F0A132]">
                          ₹24,600
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-white/6 px-4 py-2.5">
                <p className="font-mono text-[10px] text-[#AAB2C0]">
                  Shop portal · same account on web and mobile · syncs to brand admin
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
