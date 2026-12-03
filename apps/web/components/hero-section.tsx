import * as React from "react"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] w-full items-center overflow-hidden border-b border-[#F0A132]/10 px-6 py-16 lg:px-12 lg:py-24">
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[#F0A132]/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-10 h-120 w-120 rounded-full bg-[#F0A132]/[0.07] blur-[160px]" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="z-10 flex flex-col items-start lg:col-span-6">
          <h1 className="font-heading mb-6 text-4xl font-normal tracking-[-0.02em] text-[#EAF0FA] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
            White-label wholesale lens software for your brand.
          </h1>
          <p className="mb-9 max-w-xl text-base leading-relaxed text-[#AAB2C0] sm:text-lg">
            Give optical shops a branded catalog, ordering apps, and dispatch ops powered by
            DrishX, under your name, colors, and domain.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              className="inline-flex items-center gap-2 rounded-lg bg-[#F0A132] px-6 py-3.5 text-sm font-semibold text-[#0B0F14] shadow-[0_4px_20px_rgba(240,161,50,0.25)] transition-all hover:bg-[#E8941F] sm:text-base"
              href="#demo"
            >
              Book a demo
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3.5 text-sm font-medium text-white/90 transition-all hover:border-[#F0A132]/40 hover:bg-[#0F1620]/50 sm:text-base"
              href="#product"
            >
              See product
              <ArrowRight className="h-4 w-4 text-[#F0A132]" />
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center lg:col-span-6">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#F0A132]/25 bg-[#0F1620] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <div className="flex h-11 items-center justify-between border-b border-white/8 bg-[#0A0E15] px-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <span className="font-mono text-[11px] text-[#AAB2C0]">orders.yourbrand.com</span>
              <span className="rounded border border-[#F0A132]/35 bg-[#F0A132]/15 px-2 py-0.5 font-mono text-[10px] text-[#F0A132]">
                Your brand
              </span>
            </div>
            <div className="space-y-5 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-[11px] text-[#F0A132]">WHOLESALE PORTAL</div>
                  <div className="font-heading mt-1 text-xl text-[#EAF0FA]">Partner Lens Co.</div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0A132]/40 bg-[#F0A132]/15 font-mono text-xs font-bold text-[#F0A132]">
                  YB
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["Catalog", "Orders", "Dispatch"].map((label) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/8 bg-[#0B0F14] px-3 py-4 text-center"
                  >
                    <div className="font-mono text-lg font-semibold text-[#EAF0FA]">
                      {label === "Catalog" ? "2.4k" : label === "Orders" ? "186" : "42"}
                    </div>
                    <div className="mt-1 text-[11px] text-[#AAB2C0]">{label}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-white/8 bg-[#0B0F14] p-4">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#EAF0FA]">Live factory stock</span>
                  <span className="font-mono text-[#F0A132]">SYNCED</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#141A24]">
                  <div className="h-full w-3/4 bg-[#F0A132]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
