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
    <section
      className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12"
      id="demo"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ BOOK A DEMO ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            See DrishX under your brand.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            Tell us about your plants, shop network, and catalog. We will walk through a white-label
            rollout fit for your team.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between rounded-3xl border border-[#F0A132]/25 bg-[#0F1620] p-8 sm:p-10 lg:col-span-5">
            <div>
              <h3 className="font-heading mb-2 text-2xl font-normal text-[#EAF0FA]">
                Talk to platform sales
              </h3>
              <p className="mb-10 text-sm leading-relaxed text-[#AAB2C0]">
                Prefer email or chat? Reach the team directly. We typically reply the same business
                day.
              </p>

              <div className="space-y-6">
                <a
                  className="group flex items-start gap-4 transition-colors"
                  href="mailto:platform@drishx.com"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0A132]/35 bg-[#0B0F14] text-[#F0A132]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[#AAB2C0]">Email</span>
                    <span className="mt-0.5 block text-base font-semibold text-[#EAF0FA] group-hover:text-[#F0A132]">
                      platform@drishx.com
                    </span>
                  </span>
                </a>

                <a
                  className="group flex items-start gap-4 transition-colors"
                  href="https://wa.me/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0A132]/35 bg-[#0B0F14] text-[#F0A132]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[#AAB2C0]">WhatsApp</span>
                    <span className="mt-0.5 block text-base font-semibold text-[#EAF0FA] group-hover:text-[#F0A132]">
                      Chat with sales
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/8 bg-[#0F1620] p-8 sm:p-10 lg:col-span-7">
            <h3 className="font-heading mb-2 text-2xl font-normal text-[#EAF0FA]">
              Request a demo
            </h3>
            <p className="mb-8 text-sm text-[#AAB2C0]">
              A few details are enough. We will follow up by email.
            </p>

            {submitted ? (
              <div className="flex min-h-64 flex-col items-start justify-center">
                <p className="text-lg font-semibold text-[#EAF0FA]">Request sent.</p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#AAB2C0]">
                  Thanks. We will get back to you shortly at the work email you provided.
                </p>
                <button
                  className="mt-6 text-sm font-medium text-[#F0A132] transition-colors hover:text-[#E8941F]"
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: "", email: "", company: "", message: "" })
                  }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-[#EAF0FA]"
                      htmlFor="demo-name"
                    >
                      Name
                    </label>
                    <input
                      className="w-full rounded-xl border border-white/10 bg-[#0B0F14] px-4 py-3 text-sm text-[#EAF0FA] placeholder:text-[#AAB2C0]/40 outline-none transition-colors focus:border-[#F0A132]"
                      id="demo-name"
                      name="name"
                      placeholder="Your name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-[#EAF0FA]"
                      htmlFor="demo-email"
                    >
                      Work email
                    </label>
                    <input
                      className="w-full rounded-xl border border-white/10 bg-[#0B0F14] px-4 py-3 text-sm text-[#EAF0FA] placeholder:text-[#AAB2C0]/40 outline-none transition-colors focus:border-[#F0A132]"
                      id="demo-email"
                      name="email"
                      placeholder="you@company.com"
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-[#EAF0FA]"
                    htmlFor="demo-company"
                  >
                    Company
                  </label>
                  <input
                    className="w-full rounded-xl border border-white/10 bg-[#0B0F14] px-4 py-3 text-sm text-[#EAF0FA] placeholder:text-[#AAB2C0]/40 outline-none transition-colors focus:border-[#F0A132]"
                    id="demo-company"
                    name="company"
                    placeholder="Lens brand or wholesale group"
                    required
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-[#EAF0FA]"
                    htmlFor="demo-message"
                  >
                    Message
                  </label>
                  <textarea
                    className="min-h-32 w-full resize-y rounded-xl border border-white/10 bg-[#0B0F14] px-4 py-3 text-sm text-[#EAF0FA] placeholder:text-[#AAB2C0]/40 outline-none transition-colors focus:border-[#F0A132]"
                    id="demo-message"
                    name="message"
                    placeholder="Plants, shop count, catalog size, timeline..."
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F0A132] py-3.5 text-sm font-semibold text-[#0B0F14] transition-all hover:bg-[#E8941F] sm:w-auto sm:px-8"
                  type="submit"
                >
                  <Send className="h-4 w-4" />
                  Book a demo
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
