"use client"

import * as React from "react"

export function WhiteLabelSection() {
  const [branded, setBranded] = React.useState(true)

  return (
    <section className="w-full border-y border-white/6 bg-[#080C11] px-6 py-24 lg:px-8" id="white-label">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl">
              Their counter experience. Your name on it.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#AAB2C0]">
              Logo, accent, domain, and store listings present as your wholesale platform. DrishX
              stays the engine underneath.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B0F14] p-1">
            <button
              type="button"
              onClick={() => setBranded(false)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                !branded ? "bg-white/10 text-[#EAF0FA]" : "text-[#AAB2C0] hover:text-[#EAF0FA]"
              }`}
            >
              Engine
            </button>
            <button
              type="button"
              onClick={() => setBranded(true)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                branded ? "bg-[#F0A132] text-[#0B0F14]" : "text-[#AAB2C0] hover:text-[#EAF0FA]"
              }`}
            >
              Your brand
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F1620]">
          <div className="flex h-11 items-center justify-between border-b border-white/6 px-4">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold transition-colors ${
                  branded ? "bg-[#F0A132] text-[#0B0F14]" : "bg-white/10 text-[#AAB2C0]"
                }`}
              >
                {branded ? "YB" : "DX"}
              </div>
              <span className="text-sm font-medium text-[#EAF0FA]">
                {branded ? "Partner Lens Co." : "DrishX Platform"}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#AAB2C0]">
              {branded ? "orders.yourbrand.com" : "platform.drishx.com"}
            </span>
          </div>

          <div className="grid gap-0 lg:grid-cols-2">
            <div className="space-y-4 border-b border-white/6 p-6 lg:border-r lg:border-b-0">
              <div className="text-[11px] tracking-wide text-[#AAB2C0] uppercase">Shop portal</div>
              <div className="rounded-xl border border-white/6 bg-[#0B0F14] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#EAF0FA]">New Rx order</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      branded
                        ? "bg-[#F0A132]/20 text-[#F0A132]"
                        : "bg-white/10 text-[#AAB2C0]"
                    }`}
                  >
                    {branded ? "Branded" : "Default"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[12px] text-[#AAB2C0]">
                  <div className="rounded-md border border-white/6 px-3 py-2">SPH -2.25</div>
                  <div className="rounded-md border border-white/6 px-3 py-2">CYL -0.50</div>
                  <div className="rounded-md border border-white/6 px-3 py-2">Index 1.56</div>
                  <div className="rounded-md border border-white/6 px-3 py-2">HC + AR</div>
                </div>
                <button
                  type="button"
                  className={`mt-4 w-full rounded-md py-2 text-xs font-semibold transition-colors ${
                    branded
                      ? "bg-[#F0A132] text-[#0B0F14]"
                      : "bg-white/10 text-[#EAF0FA]"
                  }`}
                >
                  Place order
                </button>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <div className="text-[11px] tracking-wide text-[#AAB2C0] uppercase">What swaps</div>
              <ul className="space-y-4">
                {[
                  {
                    title: "Brand chrome",
                    body: "Wordmark, accent, and portal URL read as your company.",
                  },
                  {
                    title: "Shop-facing apps",
                    body: "Web and mobile carry your identity into every dispensary.",
                  },
                  {
                    title: "Ops stays yours",
                    body: "Catalog, stock, and dispatch controls remain with your team.",
                  },
                ].map((item) => (
                  <li key={item.title} className="border-l-2 border-[#F0A132]/50 pl-4">
                    <div className="text-sm font-medium text-[#EAF0FA]">{item.title}</div>
                    <p className="mt-1 text-sm text-[#AAB2C0]">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
