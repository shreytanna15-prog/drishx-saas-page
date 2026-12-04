"use client"

import * as React from "react"
import { Mail, MessageCircle, Send } from "lucide-react"

export function DemoSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })
  const [submitted, setSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="w-full px-6 py-24 lg:px-8" id="demo">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-xl">
          <h2 className="text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl">
            See DrishX under your brand.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#AAB2C0]">
            Tell us about your plants, shop network, and catalog. We will walk through a white-label
            rollout fit for your team.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="rounded-2xl border border-white/8 bg-[#0F1620] p-7 sm:p-8 lg:col-span-5">
            <h3 className="text-lg font-medium text-[#EAF0FA]">Talk to platform sales</h3>
            <p className="mt-2 mb-8 text-sm leading-relaxed text-[#AAB2C0]">
              Prefer email or chat? We typically reply the same business day.
            </p>

            <div className="space-y-3">
              <a
                className="flex items-center gap-3 rounded-xl border border-white/6 bg-[#0B0F14] px-4 py-3 transition-colors hover:border-[#F0A132]/35"
                href="mailto:platform@drishx.com"
              >
                <Mail className="h-4 w-4 text-[#F0A132]" />
                <div>
                  <div className="text-xs text-[#AAB2C0]">Email</div>
                  <div className="text-sm text-[#EAF0FA]">platform@drishx.com</div>
                </div>
              </a>
              <a
                className="flex items-center gap-3 rounded-xl border border-white/6 bg-[#0B0F14] px-4 py-3 transition-colors hover:border-[#F0A132]/35"
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="h-4 w-4 text-[#F0A132]" />
                <div>
                  <div className="text-xs text-[#AAB2C0]">WhatsApp</div>
                  <div className="text-sm text-[#EAF0FA]">Chat with sales</div>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-[#0F1620] p-7 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-80 flex-col items-start justify-center">
                <div className="mb-3 text-sm font-medium text-[#F0A132]">Request received</div>
                <h3 className="text-xl font-medium text-[#EAF0FA]">We will follow up by email.</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#AAB2C0]">
                  Thanks {formData.name || "there"}. Share any catalog samples in your reply if you
                  have them ready.
                </p>
              </div>
            ) : (
              <>
                <h3 className="mb-6 text-lg font-medium text-[#EAF0FA]">Request a demo</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#AAB2C0]" htmlFor="demo-name">
                        Name
                      </label>
                      <input
                        id="demo-name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData((s) => ({ ...s, name: e.target.value }))}
                        className="w-full rounded-lg border border-white/10 bg-[#0B0F14] px-3 py-2.5 text-sm text-[#EAF0FA] outline-none placeholder:text-[#AAB2C0]/50 focus:border-[#F0A132]/50"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#AAB2C0]" htmlFor="demo-email">
                        Work email
                      </label>
                      <input
                        id="demo-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData((s) => ({ ...s, email: e.target.value }))}
                        className="w-full rounded-lg border border-white/10 bg-[#0B0F14] px-3 py-2.5 text-sm text-[#EAF0FA] outline-none placeholder:text-[#AAB2C0]/50 focus:border-[#F0A132]/50"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#AAB2C0]" htmlFor="demo-company">
                      Company
                    </label>
                    <input
                      id="demo-company"
                      name="company"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData((s) => ({ ...s, company: e.target.value }))}
                      className="w-full rounded-lg border border-white/10 bg-[#0B0F14] px-3 py-2.5 text-sm text-[#EAF0FA] outline-none placeholder:text-[#AAB2C0]/50 focus:border-[#F0A132]/50"
                      placeholder="Lens brand or wholesale group"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#AAB2C0]" htmlFor="demo-message">
                      Message
                    </label>
                    <textarea
                      id="demo-message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData((s) => ({ ...s, message: e.target.value }))}
                      className="min-h-28 w-full resize-y rounded-lg border border-white/10 bg-[#0B0F14] px-3 py-2.5 text-sm text-[#EAF0FA] outline-none placeholder:text-[#AAB2C0]/50 focus:border-[#F0A132]/50"
                      placeholder="Plants, shop count, catalog size, timeline..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F0A132] px-4 py-2.5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#E8941F] sm:w-auto"
                  >
                    Book a demo
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
