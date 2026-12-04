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
        <section className="w-full border-b border-white/6 px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] tracking-[0.14em] text-[#F0A132]">
                {caption}
              </div>
              <h1 className="mt-3 text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl lg:text-[40px] lg:leading-tight">
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#AAB2C0]">
                {summary}
              </p>
              <p className="mt-4 font-mono text-[11px] text-[#AAB2C0]/70">
                Last updated: {updatedAt}
              </p>
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
              <nav className="hidden lg:block" aria-label="On this page">
                <div className="sticky top-24">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#AAB2C0]">
                    ON THIS PAGE
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-baseline gap-2 text-sm text-[#AAB2C0] transition-colors hover:text-[#EAF0FA]"
                        >
                          <span className="font-mono text-[10px] text-[#F0A132]/80 group-hover:text-[#F0A132]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="leading-snug">{section.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>

              <div className="min-w-0 max-w-3xl border-t border-white/10">
                {sections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 border-b border-white/10 py-9 sm:py-10"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tracking-wide text-[#F0A132]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-xl font-medium tracking-tight text-[#EAF0FA] sm:text-2xl">
                        {section.title}
                      </h2>
                    </div>
                    <div className="mt-4 space-y-4 sm:pl-9">
                      {section.paragraphs.map((paragraph, pIndex) => (
                        <p
                          key={`${section.id}-${pIndex}`}
                          className="text-[15px] leading-relaxed text-[#AAB2C0] sm:text-base"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <Link
                className="text-sm font-medium text-[#F0A132] transition-colors hover:text-[#E8941F]"
                href="/"
              >
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
