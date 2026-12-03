"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

const FAQS = [
  {
    id: "hosting",
    question: "Do you host the platform or do we?",
    answer:
      "DrishX can run as a managed deployment for your brand. Hosting details and environment options are covered in the demo so we match how your ops team works today.",
  },
  {
    id: "customization",
    question: "How deep does white-label go?",
    answer:
      "Logo, colors, domain, and shop-facing chrome are in scope. Catalog structure, stock rules, and dispatch workflows stay configurable for your wholesale model.",
  },
  {
    id: "data",
    question: "Is shop and order data isolated per brand?",
    answer:
      "Yes. Each white-label deployment keeps shop accounts, orders, and stock under your tenant. We do not mix competitor catalogs or shop bases.",
  },
  {
    id: "apps",
    question: "Do shops get both web and mobile?",
    answer:
      "Yes. The same shop account works on the branded web portal and mobile apps, so counters can order on the floor and finish on desktop.",
  },
  {
    id: "timeline",
    question: "How long does a typical rollout take?",
    answer:
      "Brand setup and catalog import can move quickly once assets and stock data are ready. Shop onboarding timing depends on how many retailers you invite in the first wave.",
  },
] as const

export function FaqSection() {
  const [openId, setOpenId] = React.useState<string | null>(FAQS[0].id)

  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12" id="faq">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ FAQ ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            Questions brands ask first.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            Hosting, branding depth, data isolation, apps, and rollout timing.
          </p>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-white/8 border-y border-white/8">
          {FAQS.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id}>
                <button
                  aria-controls={`faq-panel-${item.id}`}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#F0A132]"
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span
                    className={cn(
                      "text-base font-semibold sm:text-lg",
                      isOpen ? "text-[#F0A132]" : "text-[#EAF0FA]"
                    )}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-[#AAB2C0] transition-transform duration-200",
                      isOpen && "rotate-180 text-[#F0A132]"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-200 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                  id={`faq-panel-${item.id}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-[#AAB2C0] sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-[#AAB2C0]">
          Need a walkthrough for your catalog?{" "}
          <a
            className="font-medium text-[#F0A132] transition-colors hover:text-[#E8941F]"
            href="#demo"
          >
            Book a demo
          </a>
          .
        </p>
      </div>
    </section>
  )
}
