import * as React from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export interface LegalSection {
  id: string
  title: string
  paragraphs: string[]
}

interface LegalPageShellProps {
  caption: string
  title: string
  summary: string
  updatedAt: string
  sections: LegalSection[]
}

export function LegalPageShell({
  caption,
  title,
  summary,
  updatedAt,
  sections,
}: LegalPageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F14] text-[#EAF0FA]">
      <Navbar />
      <main className="w-full flex-1 pt-16">
        <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl">
              <div className="mb-14 text-center">
                <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
                  {caption}
                </div>
                <h1 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
                  {title}
                </h1>
                <p className="mb-4 text-base leading-relaxed text-[#AAB2C0]">{summary}</p>
                <p className="font-mono text-xs text-[#AAB2C0]/70">
                  Last updated: {updatedAt}
                </p>
              </div>

              <div className="space-y-0">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    className="border-t border-white/8 py-10 first:border-t-0 first:pt-0"
                    id={section.id}
                  >
                    <h2 className="font-heading mb-4 text-2xl font-normal tracking-tight text-[#EAF0FA]">
                      {section.title}
                    </h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph, index) => (
                        <p
                          key={`${section.id}-${index}`}
                          className="text-base leading-relaxed text-[#AAB2C0]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 border-t border-white/8 pt-8 text-center">
                <Link
                  className="text-sm font-medium text-[#F0A132] transition-colors hover:text-[#E8941F]"
                  href="/"
                >
                  Back to home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
