"use client"

import * as React from "react"
import { Plus, Minus } from "lucide-react"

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
    id: "pricing",
    question: "How does commercial pricing work?",
    answer:
      "There is one commercial plan. Scope and pricing depend on plants, shop count, and catalog size. We quote after a demo walkthrough.",
  },
  {
    id: "timeline",
    question: "How long does a typical rollout take?",
    answer:
      "Brand setup and catalog import can move quickly once assets and stock data are ready. Shop onboarding timing depends on how many retailers you invite in the first wave.",
  },
] as const

type FaqId = (typeof FAQS)[number]["id"]

const DEFAULT_OPEN: FaqId = FAQS[0].id

export function FaqSection() {
  const [openId, setOpenId] = React.useState<FaqId | null>(DEFAULT_OPEN)

  return (
    <section className="w-full px-6 py-20 lg:px-8" id="faq">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-xl font-medium tracking-tight text-[#EAF0FA] sm:text-2xl lg:text-[28px] lg:leading-snug">
            Questions brands ask first.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#AAB2C0] sm:text-[15px]">
            Hosting, white-label depth, data, apps, pricing, and rollout.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl border-t border-white/10">
          {FAQS.map((item) => {
            const open = openId === item.id
            return (
              <div key={item.id} className="border-b border-white/10">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-start justify-between gap-6 py-5 text-left sm:py-6"
                  onClick={() => setOpenId(open ? null : item.id)}
                >
                  <span className="min-w-0 text-[15px] font-medium leading-snug text-[#EAF0FA] sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      open
                        ? "border-[#F0A132]/50 text-[#F0A132]"
                        : "border-white/15 text-[#AAB2C0]"
                    }`}
                    aria-hidden
                  >
                    {open ? (
                      <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : (
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 pr-10 text-sm leading-relaxed text-[#AAB2C0] sm:text-[15px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-10 text-center text-sm text-[#AAB2C0]">
          Still deciding fit?{" "}
          <a
            className="font-medium text-[#F0A132] transition-colors hover:text-[#E8941F]"
            href="#demo"
          >
            Book a demo
          </a>
        </p>
      </div>
    </section>
  )
}
