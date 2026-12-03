import * as React from "react"
import { ArrowRight } from "lucide-react"

export function WhiteLabelSection() {
  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12" id="white-label">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ YOUR BRAND ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            Their counter experience. Your name on it.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            Logo, colors, domain, and store listings present as your wholesale platform. DrishX
            stays the engine underneath.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <ul className="space-y-6">
              {[
                {
                  title: "Brand chrome",
                  body: "Wordmark, accent color, and portal URL read as your company, not a generic tool.",
                },
                {
                  title: "Shop-facing apps",
                  body: "Web portal and mobile ordering carry your identity into every dispensary account.",
                },
                {
                  title: "Ops stays yours",
                  body: "Admin catalog, stock, and dispatch controls remain with your team.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F0A132]" />
                  <div>
                    <h3 className="mb-1 text-base font-semibold text-[#EAF0FA]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#AAB2C0]">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <div className="rounded-2xl border border-white/10 bg-[#0F1620] p-5">
                <div className="mb-4 font-mono text-[11px] text-[#AAB2C0]">BASE ENGINE</div>
                <div className="mb-3 flex h-12 items-center gap-3 rounded-xl border border-white/8 bg-[#0B0F14] px-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F0A132] text-xs font-bold text-[#0B0F14]">
                    DX
                  </span>
                  <span className="text-sm font-semibold text-[#EAF0FA]">DrishX Portal</span>
                </div>
                <div className="space-y-2">
                  <div className="h-3 rounded bg-white/8" />
                  <div className="h-3 w-4/5 rounded bg-white/6" />
                  <div className="h-3 w-3/5 rounded bg-white/6" />
                </div>
              </div>

              <div className="hidden justify-center sm:flex">
                <ArrowRight className="h-5 w-5 text-[#F0A132]" />
              </div>

              <div className="rounded-2xl border border-[#F0A132]/35 bg-[#0F1620] p-5 shadow-[0_0_40px_rgba(240,161,50,0.08)]">
                <div className="mb-4 font-mono text-[11px] text-[#F0A132]">WHITE-LABELED</div>
                <div className="mb-3 flex h-12 items-center gap-3 rounded-xl border border-[#F0A132]/30 bg-[#0B0F14] px-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F0A132]/50 bg-[#F0A132]/15 text-xs font-bold text-[#F0A132]">
                    PL
                  </span>
                  <span className="text-sm font-semibold text-[#EAF0FA]">Partner Lens Co.</span>
                </div>
                <div className="space-y-2">
                  <div className="h-3 rounded bg-[#F0A132]/25" />
                  <div className="h-3 w-4/5 rounded bg-[#F0A132]/15" />
                  <div className="h-3 w-3/5 rounded bg-[#F0A132]/10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
