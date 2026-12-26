import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const WHOLESALE_SITE_URL =
  process.env.NEXT_PUBLIC_WHOLESALE_URL?.trim() || "https://drishx.com"

export function Footer() {
  return (
    <footer className="w-full border-t border-white/6 bg-[#0B0F14]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between lg:px-8">
        <div className="flex flex-col gap-3">
          <Image
            src="/drishx-logo-full.png"
            alt="DrishX"
            width={120}
            height={40}
            className="h-7 w-auto object-contain"
          />
          <p className="text-xs text-[#AAB2C0]/70">© 2026 DrishX. All rights reserved.</p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <a
            className="text-sm text-[#EAF0FA] transition-colors hover:text-[#F0A132]"
            href="mailto:platform@drishx.com"
          >
            platform@drishx.com
          </a>
          <div className="flex flex-wrap gap-5 text-xs text-[#AAB2C0]">
            <Link className="transition-colors hover:text-[#EAF0FA]" href="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className="transition-colors hover:text-[#EAF0FA]" href="/terms-and-conditions">
              Terms &amp; Conditions
            </Link>
            <a
              className="inline-flex items-center gap-1 text-[#F0A132] transition-colors hover:text-[#E8941F]"
              href={WHOLESALE_SITE_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              DrishX Wholesale
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
