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
    <section className="w-full border-t border-white/6 px-6 py-24 lg:px-8" id="faq">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-xl">
          <h2 className="text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl">
            Questions brands ask first.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#AAB2C0]">
            Hosting, branding depth, data isolation, apps, and rollout timing.
          </p>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-white/6 border-y border-white/6">
          {FAQS.map((item) => {
            const open = openId === item.id
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  onClick={() => setOpenId(open ? null : item.id)}
                >
                  <span className="text-sm font-medium text-[#EAF0FA] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#AAB2C0] transition-transform",
                      open && "rotate-180 text-[#F0A132]"
                    )}
                  />
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-[#AAB2C0]">{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-[#AAB2C0]">
          Need a walkthrough for your catalog?{" "}
          <a className="font-medium text-[#F0A132] hover:text-[#E8941F]" href="#demo">
            Book a demo
          </a>
          .
        </p>
      </div>
    </section>
  )
}
