"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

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

        <div className="mx-auto mt-12 max-w-2xl">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F1620]">
            {FAQS.map((item, index) => {
              const open = openId === item.id
              return (
                <div
                  key={item.id}
                  className={index > 0 ? "border-t border-white/8" : undefined}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/2 sm:px-6 sm:py-5"
                    onClick={() => setOpenId(open ? null : item.id)}
                  >
                    <span className="flex min-w-0 gap-3 sm:gap-4">
                      <span className="mt-0.5 font-mono text-[11px] tracking-wide text-[#F0A132]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-medium text-[#EAF0FA] sm:text-[15px]">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`mt-0.5 h-4 w-4 shrink-0 transition-transform duration-200 ${
                        open ? "rotate-180 text-[#F0A132]" : "text-[#AAB2C0]"
                      }`}
                      aria-hidden
                    />
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pl-12 text-sm leading-relaxed text-[#AAB2C0] sm:px-6 sm:pl-13 sm:pb-5">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="mt-8 text-center text-sm text-[#AAB2C0]">
            Still deciding fit?{" "}
            <a
              className="font-medium text-[#F0A132] transition-colors hover:text-[#E8941F]"
              href="#demo"
            >
              Book a demo
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
