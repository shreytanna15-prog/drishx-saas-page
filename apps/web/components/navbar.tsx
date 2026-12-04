"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/6 bg-[#0B0F14]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link className="flex items-center transition-opacity hover:opacity-90" href="/">
          <Image
            src="/drishx-logo-full.png"
            alt="DrishX"
            width={132}
            height={44}
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 text-[13px] text-[#AAB2C0] md:flex">
          <a className="transition-colors hover:text-[#EAF0FA]" href="#product">
            Product
          </a>
          <a className="transition-colors hover:text-[#EAF0FA]" href="#white-label">
            White label
          </a>
          <a className="transition-colors hover:text-[#EAF0FA]" href="#rollout">
            Rollout
          </a>
          <a className="transition-colors hover:text-[#EAF0FA]" href="#faq">
            FAQ
          </a>
        </nav>

        <a
          className="inline-flex items-center justify-center rounded-md bg-[#F0A132] px-3.5 py-1.5 text-[13px] font-semibold text-[#0B0F14] transition-colors hover:bg-[#E8941F]"
          href="#demo"
        >
          Book a demo
        </a>
      </div>
    </header>
  )
}
