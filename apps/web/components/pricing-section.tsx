import Link from "next/link"
import { Check } from "lucide-react"

const INCLUDES = [
  "Customized lens ERP for wholesale ops",
  "Admin panel web app for your business",
  "Shop web app under your brand",
  "Shop mobile app under your brand",
  "White-label name, logo, accent, and domain",
  "Dedicated customer environment",
  "Hosting and go-live guidance",
  "Onboarding and catalog import help",
] as const

export function PricingSection() {
  return (
    <section className="w-full border-y border-white/6 px-6 py-20 lg:px-8" id="pricing">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-xl font-medium tracking-tight text-[#EAF0FA] sm:text-2xl lg:text-[28px] lg:leading-snug">
            Simple commercial pricing.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#AAB2C0] sm:text-[15px]">
            One plan. Scoped to your plants, shops, and catalog after the demo.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-md">
          <div className="rounded-2xl border border-[#F0A132]/35 bg-[#0F1620] p-7 sm:p-8">
            <div className="text-center">
              <div className="font-mono text-[11px] tracking-wide text-[#F0A132]">COMMERCIAL</div>
              <div className="mt-4 text-4xl font-medium tracking-tight text-[#EAF0FA]">Custom</div>
              <p className="mt-2 text-sm text-[#AAB2C0]">Quoted after demo</p>
            </div>

            <Link
              href="#demo"
              className="mt-7 flex w-full items-center justify-center rounded-md bg-[#F0A132] px-4 py-2.5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#E8941F]"
            >
              Book a demo
            </Link>

            <ul className="mt-8 space-y-3 border-t border-white/8 pt-7">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#EAF0FA]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A132]"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  <span className="leading-snug text-[#AAB2C0]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
