import * as React from "react"
import { Monitor, Smartphone, LayoutDashboard } from "lucide-react"

export function PlatformSection() {
  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12" id="platform">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ EVERYWHERE ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            Web, app, and admin. One account model.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            Shops order from the counter browser or phone. Your team runs catalog and fulfillment
            in admin. Everything stays in sync.
          </p>
        </div>

        <div className="relative mx-auto flex max-w-5xl flex-col items-center lg:flex-row lg:items-end lg:justify-center">
          <div className="z-10 w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0E141D] shadow-[0_30px_70px_rgba(0,0,0,0.7)] lg:w-[70%]">
            <div className="flex h-10 items-center gap-2 border-b border-white/8 bg-[#0A0E15] px-4">
              <Monitor className="h-3.5 w-3.5 text-[#F0A132]" />
              <span className="font-mono text-[11px] text-[#AAB2C0]">Web portal</span>
            </div>
            <div className="grid grid-cols-3 gap-3 bg-[#0B0F14] p-6">
              {["Single Vision", "Progressive", "Blue-Cut"].map((label) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/8 bg-[#0F1620] px-3 py-5 text-center transition-colors hover:border-[#F0A132]/40"
                >
                  <div className="text-xs font-semibold text-[#EAF0FA]">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-20 mt-6 w-56 rounded-[36px] border-4 border-[#222A36] bg-black p-3 shadow-[0_30px_70px_rgba(0,0,0,0.85)] sm:w-64 lg:mt-0 lg:-ml-16">
            <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0B0F14]">
              <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                <Smartphone className="h-3.5 w-3.5 text-[#F0A132]" />
                <span className="font-mono text-[10px] text-[#AAB2C0]">Mobile</span>
              </div>
              <div className="space-y-3 p-4">
                <div className="rounded-xl border border-[#F0A132]/30 bg-[#0F1620] p-3">
                  <div className="font-mono text-[10px] text-[#F0A132]">QUICK ORDER</div>
                  <div className="mt-1 text-xs font-semibold text-[#EAF0FA]">-2.25 SPH</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#0F1620] p-3 text-[11px] text-[#AAB2C0]">
                  Batch tracking on the floor
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 w-full max-w-xs rounded-2xl border border-[#F0A132]/25 bg-[#0F1620] p-5 lg:absolute lg:right-0 lg:bottom-8 lg:mt-0">
            <div className="mb-3 flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4 text-[#F0A132]" />
              <span className="text-sm font-semibold text-[#EAF0FA]">Admin</span>
            </div>
            <p className="text-xs leading-relaxed text-[#AAB2C0]">
              Catalog, stock matrices, shop accounts, and dispatch controls for your ops team.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
