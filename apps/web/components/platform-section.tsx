import { Monitor, Smartphone, LayoutDashboard } from "lucide-react"

export function PlatformSection() {
  return (
    <section className="w-full px-6 py-24 lg:px-8" id="platform">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-xl">
          <h2 className="text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl">
            Web, app, and admin. One account model.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#AAB2C0]">
            Shops order from the counter browser or phone. Your team runs catalog and fulfillment in
            admin. Everything stays in sync.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F1620]">
            <div className="flex h-10 items-center gap-2 border-b border-white/6 px-4">
              <Monitor className="h-3.5 w-3.5 text-[#F0A132]" />
              <span className="text-[12px] text-[#AAB2C0]">Web portal</span>
            </div>
            <div className="grid grid-cols-3 gap-3 p-5 sm:p-6">
              {["Single Vision", "Progressive", "Blue-Cut"].map((label) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/6 bg-[#0B0F14] px-3 py-6 text-center"
                >
                  <div className="text-xs font-medium text-[#EAF0FA]">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:absolute lg:-right-2 lg:-bottom-8 lg:mt-0 lg:w-70">
            <div className="mx-auto w-full max-w-55 rounded-[28px] border-[3px] border-[#1A2230] bg-black p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)] lg:mx-0">
              <div className="overflow-hidden rounded-[22px] bg-[#0B0F14]">
                <div className="flex items-center justify-between border-b border-white/6 px-3 py-2.5">
                  <Smartphone className="h-3 w-3 text-[#F0A132]" />
                  <span className="font-mono text-[9px] text-[#AAB2C0]">Mobile</span>
                </div>
                <div className="space-y-2 p-3">
                  <div className="rounded-lg border border-[#F0A132]/30 bg-[#0F1620] p-2.5">
                    <div className="font-mono text-[9px] text-[#F0A132]">QUICK ORDER</div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#EAF0FA]">-2.25 SPH</div>
                  </div>
                  <div className="rounded-lg border border-white/6 bg-[#0F1620] p-2.5 text-[10px] text-[#AAB2C0]">
                    Batch tracking on the floor
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#F0A132]/25 bg-[#0F1620] p-4 lg:w-full">
              <div className="mb-2 flex items-center gap-2">
                <LayoutDashboard className="h-3.5 w-3.5 text-[#F0A132]" />
                <span className="text-sm font-medium text-[#EAF0FA]">Admin</span>
              </div>
              <p className="text-xs leading-relaxed text-[#AAB2C0]">
                Catalog, stock matrices, shop accounts, and dispatch for your ops team.
              </p>
            </div>
          </div>

          <div className="hidden h-24 lg:block" />
        </div>
      </div>
    </section>
  )
}
