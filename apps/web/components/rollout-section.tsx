import * as React from "react"
import { Palette, BookOpen, Users, Rocket } from "lucide-react"

const STEPS = [
  {
    beat: "01",
    icon: Palette,
    title: "Brand setup",
    description: "Logo, accent, domain, and store listing identity for your wholesale portal.",
  },
  {
    beat: "02",
    icon: BookOpen,
    title: "Catalog",
    description: "Import products, power ranges, coatings, and live stock rules.",
  },
  {
    beat: "03",
    icon: Users,
    title: "Shop onboard",
    description: "Invite retailers, set account access, and train the counter workflow.",
  },
  {
    beat: "04",
    icon: Rocket,
    title: "Go live",
    description: "Open ordering, cutoffs, and dispatch under your branded experience.",
  },
] as const

export function RolloutSection() {
  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12" id="rollout">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ ROLLOUT ]
          </div>
          <h2 className="font-heading text-3xl font-normal tracking-tight text-[#EAF0FA] sm:text-4xl lg:text-5xl">
            From brand setup to live shops in four beats
          </h2>
        </div>

        <div className="relative py-6">
          <div className="absolute top-10.75 right-[10%] left-[10%] hidden h-0.5 bg-linear-to-r from-[#F0A132]/20 via-[#F0A132] to-[#F0A132]/20 shadow-[0_0_12px_rgba(240,161,50,0.6)] md:block" />

          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.beat} className="flex flex-col items-center text-center">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#F0A132] bg-[#0F1620] text-[#F0A132] shadow-[0_0_20px_rgba(240,161,50,0.3)] transition-transform hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="mb-1 font-mono text-xs tracking-wider text-[#F0A132]">
                    BEAT {step.beat}
                  </span>
                  <h3 className="mb-2 text-base font-semibold text-[#EAF0FA]">{step.title}</h3>
                  <p className="max-w-55 text-xs leading-relaxed text-[#AAB2C0]">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
