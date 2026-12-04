"use client"

import * as React from "react"
import { Clock, Mail, MessageCircle, Phone, Send } from "lucide-react"

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#0B0F14] px-3 py-2.5 text-sm text-[#EAF0FA] outline-none placeholder:text-[#AAB2C0]/50 focus:border-[#F0A132]/50"

const AVAILABILITY = [{ day: "Mon – Sat", hours: "10:00 – 19:00 IST" }] as const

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
    <section className="w-full border-t border-white/6 px-6 py-20 lg:px-8" id="demo">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-xl font-medium tracking-tight text-[#EAF0FA] sm:text-2xl lg:text-[28px] lg:leading-snug">
            See DrishX under your brand.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#AAB2C0] sm:text-[15px]">
            Tell us about your plants, shops, and catalog. We will walk through a white-label fit.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 lg:grid-cols-5">
          {/* Contact details */}
          <div className="rounded-2xl border border-white/10 bg-[#0F1620] p-6 sm:p-7 lg:col-span-2">
            <div className="font-mono text-[11px] tracking-wide text-[#F0A132]">REACH US</div>
            <h3 className="mt-2 text-lg font-medium text-[#EAF0FA]">Talk to platform sales</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#AAB2C0]">
              Prefer a call or chat? We typically reply the same business day.
            </p>

            <div className="mt-7 space-y-3">
              <a
                className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0B0F14] px-4 py-3.5 transition-colors hover:border-[#F0A132]/35"
                href="tel:+919999999999"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A132]" aria-hidden />
                <div>
                  <div className="text-[11px] text-[#AAB2C0]">Phone</div>
                  <div className="mt-0.5 text-sm text-[#EAF0FA]">+91 99999 99999</div>
                </div>
              </a>

              <a
                className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0B0F14] px-4 py-3.5 transition-colors hover:border-[#F0A132]/35"
                href="mailto:platform@drishx.com"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A132]" aria-hidden />
                <div>
                  <div className="text-[11px] text-[#AAB2C0]">Email</div>
                  <div className="mt-0.5 text-sm text-[#EAF0FA]">platform@drishx.com</div>
                </div>
              </a>

              <a
                className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0B0F14] px-4 py-3.5 transition-colors hover:border-[#F0A132]/35"
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A132]" aria-hidden />
                <div>
                  <div className="text-[11px] text-[#AAB2C0]">WhatsApp</div>
                  <div className="mt-0.5 text-sm text-[#EAF0FA]">Chat with sales</div>
                </div>
              </a>
            </div>

            <div className="mt-7 border-t border-white/8 pt-6">
              <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-[#AAB2C0]">
                <Clock className="h-3.5 w-3.5 text-[#F0A132]" aria-hidden />
                AVAILABILITY
              </div>
              <ul className="mt-4 space-y-2.5">
                {AVAILABILITY.map((slot) => (
                  <li
                    key={slot.day}
                    className="flex items-baseline justify-between gap-3 text-sm"
                  >
                    <span className="text-[#EAF0FA]">{slot.day}</span>
                    <span className="font-mono text-[12px] text-[#AAB2C0]">{slot.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-white/10 bg-[#0F1620] p-6 sm:p-8 lg:col-span-3">
            {submitted ? (
              <div className="flex min-h-70 flex-col justify-center py-6 text-center sm:text-left">
                <div className="font-mono text-[11px] tracking-wide text-[#F0A132]">
                  REQUEST RECEIVED
                </div>
                <h3 className="mt-3 text-lg font-medium text-[#EAF0FA]">
                  We will follow up by email.
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#AAB2C0]">
                  Thanks {formData.name || "there"}. Share catalog samples in your reply if you have
                  them ready.
                </p>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      className="mb-1.5 block text-xs font-medium text-[#AAB2C0]"
                      htmlFor="demo-name"
                    >
                      Name
                    </label>
                    <input
                      id="demo-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData((s) => ({ ...s, name: e.target.value }))}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      className="mb-1.5 block text-xs font-medium text-[#AAB2C0]"
                      htmlFor="demo-email"
                    >
                      Work email
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData((s) => ({ ...s, email: e.target.value }))}
                      className={inputClass}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-xs font-medium text-[#AAB2C0]"
                    htmlFor="demo-company"
                  >
                    Company
                  </label>
                  <input
                    id="demo-company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData((s) => ({ ...s, company: e.target.value }))}
                    className={inputClass}
                    placeholder="Lens brand or wholesale group"
                  />
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-xs font-medium text-[#AAB2C0]"
                    htmlFor="demo-message"
                  >
                    Message
                  </label>
                  <textarea
                    id="demo-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData((s) => ({ ...s, message: e.target.value }))}
                    className={`min-h-28 resize-y ${inputClass}`}
                    placeholder="Plants, shop count, catalog size, timeline..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F0A132] px-4 py-2.5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#E8941F]"
                >
                  Book a demo
                  <Send className="h-3.5 w-3.5" aria-hidden />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
