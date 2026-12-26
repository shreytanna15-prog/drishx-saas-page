"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Menu, X } from "lucide-react"

const WHOLESALE_SITE_URL =
  process.env.NEXT_PUBLIC_WHOLESALE_URL?.trim() || "https://drishx.com"

const NAV_LINKS = [
  { href: "#product", label: "Product" },
  { href: "#white-label", label: "White label" },
  { href: "#audience", label: "Buyers" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const

export function Navbar() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/8 bg-[#0B0F14]/92 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 lg:px-8">
        <Link
          className="flex min-w-0 items-center gap-3 transition-opacity hover:opacity-90"
          href="/"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/drishx-logo-full.png"
            alt="DrishX"
            width={132}
            height={44}
            className="h-7 w-auto object-contain sm:h-8"
            priority
          />
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />
          <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#AAB2C0] sm:inline">
            SERVICES
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-[13px] text-[#AAB2C0] lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="transition-colors hover:text-[#EAF0FA]"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <a
            className="inline-flex items-center gap-1 text-[#F0A132] transition-colors hover:text-[#E8941F]"
            href={WHOLESALE_SITE_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            DrishX Wholesale
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            className="hidden items-center justify-center rounded-md border border-white/12 px-3 py-1.5 text-[13px] font-medium text-[#EAF0FA] transition-colors hover:border-white/20 hover:bg-white/3 sm:inline-flex"
            href="#demo"
          >
            Contact
          </a>
          <a
            className="inline-flex items-center justify-center rounded-md bg-[#F0A132] px-3.5 py-1.5 text-[13px] font-semibold text-[#0B0F14] transition-colors hover:bg-[#E8941F]"
            href="#demo"
          >
            Book a demo
          </a>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-[#EAF0FA] transition-colors hover:bg-white/4 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/8 bg-[#0B0F14] lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                className="rounded-md px-3 py-2.5 text-sm text-[#AAB2C0] transition-colors hover:bg-white/4 hover:text-[#EAF0FA]"
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              className="mt-1 rounded-md px-3 py-2.5 text-sm text-[#EAF0FA] transition-colors hover:bg-white/4 sm:hidden"
              href="#demo"
              onClick={() => setOpen(false)}
            >
              Contact
            </a>
            <a
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-2.5 text-sm text-[#F0A132] transition-colors hover:bg-white/4"
              href={WHOLESALE_SITE_URL}
              rel="noopener noreferrer"
              target="_blank"
              onClick={() => setOpen(false)}
            >
              DrishX Wholesale
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
