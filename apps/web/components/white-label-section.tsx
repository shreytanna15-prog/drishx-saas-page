"use client"

import * as React from "react"
import { LayoutDashboard, Monitor, Smartphone, type LucideIcon } from "lucide-react"

type Brand = {
  id: string
  name: string
  initials: string
  accent: string
  domain: string
  appName: string
}

const BRANDS: Brand[] = [
  {
    id: "partner",
    name: "Partner Lens Co.",
    initials: "PL",
    accent: "#F0A132",
    domain: "order.partnerlens.com",
    appName: "Partner Lens",
  },
  {
    id: "apex",
    name: "Apex Optical",
    initials: "AO",
    accent: "#60A5FA",
    domain: "order.apexoptical.com",
    appName: "Apex Optical",
  },
  {
    id: "clearvue",
    name: "ClearVue Labs",
    initials: "CV",
    accent: "#34D399",
    domain: "order.clearvue.com",
    appName: "ClearVue",
  },
]

const DEFAULT_BRAND: Brand = BRANDS[0] as Brand

function OrbitCard({
  children,
  dashed = false,
  className = "",
}: {
  children: React.ReactNode
  dashed?: boolean
  className?: string
}) {
  return (
    <div
      className={`rounded-2xl border bg-[#0F1620] px-5 py-5 text-center sm:px-6 sm:py-6 ${
        dashed ? "border-dashed border-white/25" : "border-white/12"
      } ${className}`}
    >
      {children}
    </div>
  )
}

function SurfaceCard({
  icon: Icon,
  title,
  meta,
  accent,
}: {
  icon: LucideIcon
  title: string
  meta: string
  accent: string
}) {
  return (
    <OrbitCard>
      <div
        className="mx-auto flex h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: `${accent}22` }}
      >
        <Icon className="h-4 w-4" style={{ color: accent }} />
      </div>
      <div className="mt-3 text-[15px] font-medium text-[#EAF0FA]">{title}</div>
      <div className="mt-1 truncate font-mono text-[11px] text-[#AAB2C0]">{meta}</div>
    </OrbitCard>
  )
}

function BrandHub({ brand }: { brand: Brand }) {
  return (
    <div className="relative aspect-square w-50 sm:w-55">
      <div
        className="absolute inset-[12%] rotate-45 rounded-2xl border-2 transition-[border-color,box-shadow,background-color] duration-300"
        style={{
          borderColor: brand.accent,
          backgroundColor: `${brand.accent}18`,
          boxShadow: `0 0 48px ${brand.accent}28`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div
          className="font-mono text-[10px] tracking-[0.14em]"
          style={{ color: brand.accent }}
        >
          02 · BRAND
        </div>
        <div
          className="mt-2 flex h-9 w-9 items-center justify-center rounded-lg text-[11px] font-bold text-[#0B0F14] transition-colors duration-300"
          style={{ backgroundColor: brand.accent }}
        >
          {brand.initials}
        </div>
        <div className="mt-2 text-[13px] font-medium leading-tight text-[#EAF0FA]">
          {brand.name}
        </div>
        <div className="mt-1 font-mono text-[9px] text-[#AAB2C0]">{brand.domain}</div>
      </div>
    </div>
  )
}

export function WhiteLabelSection() {
  const [activeId, setActiveId] = React.useState(DEFAULT_BRAND.id)
  const brand = BRANDS.find((b) => b.id === activeId) ?? DEFAULT_BRAND
  const adminHost = `admin.${brand.domain.replace(/^order\./, "")}`

  const surfaces = [
    { icon: Monitor, title: "Shop web", meta: brand.domain },
    { icon: Smartphone, title: "Shop mobile", meta: brand.appName },
    { icon: LayoutDashboard, title: "Brand admin", meta: adminHost },
  ]

  return (
    <section
      className="w-full border-y border-white/6 bg-[#080C11] px-6 py-20 lg:px-8"
      id="white-label"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-xl font-medium tracking-tight text-[#EAF0FA] sm:text-2xl lg:text-[28px] lg:leading-snug">
            Shops see your brand. DrishX stays the engine.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#AAB2C0] sm:text-[15px]">
            One engine. Your skin. Three surfaces. Pick a brand and watch the map update.
          </p>
        </div>

        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl opacity-[0.3]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(234,240,250,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(234,240,250,0.04) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
            aria-hidden
          />

          <div className="relative rounded-3xl border border-white/10 bg-[#0B0F14]/85 px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-12">
            <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
              <span className="mr-1 font-mono text-[10px] tracking-wide text-[#AAB2C0]">
                BRAND
              </span>
              {BRANDS.map((b) => {
                const active = b.id === activeId
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setActiveId(b.id)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 transition-colors ${
                      active
                        ? "border-transparent text-[#0B0F14]"
                        : "border-white/10 bg-transparent text-[#AAB2C0] hover:border-white/20 hover:text-[#EAF0FA]"
                    }`}
                    style={active ? { backgroundColor: b.accent } : undefined}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-bold ${
                        active ? "bg-[#0B0F14]/20 text-[#0B0F14]" : "text-[#0B0F14]"
                      }`}
                      style={!active ? { backgroundColor: b.accent } : undefined}
                    >
                      {b.initials}
                    </span>
                    <span className="text-[11px] font-medium">{b.name}</span>
                  </button>
                )
              })}
            </div>

            {/* Mobile: compact vertical chart */}
            <div className="mx-auto flex max-w-md flex-col items-center gap-3 lg:hidden">
              <OrbitCard dashed className="w-full">
                <div className="font-mono text-[10px] tracking-[0.14em] text-[#AAB2C0]">
                  01 · ENGINE
                </div>
                <div className="mt-1 text-sm font-medium text-[#EAF0FA]">DrishX engine</div>
              </OrbitCard>
              <BrandHub brand={brand} />
              <div className="grid w-full gap-3">
                {surfaces.map((s) => (
                  <SurfaceCard key={s.title} {...s} accent={brand.accent} />
                ))}
              </div>
              <OrbitCard className="w-full">
                <div className="font-mono text-[10px] tracking-[0.14em] text-[#AAB2C0]">
                  04 · OUTCOME
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#EAF0FA]">
                  Shops order under{" "}
                  <span style={{ color: brand.accent }}>{brand.name}</span>
                </p>
              </OrbitCard>
            </div>

            {/* Desktop: orbit chart — shorter spokes, fuller cards */}
            <div className="relative mx-auto hidden aspect-[1.45/1] w-full max-w-5xl lg:block">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 1000 690"
                fill="none"
                aria-hidden
              >
                <ellipse
                  cx="500"
                  cy="345"
                  rx="230"
                  ry="180"
                  stroke="rgba(234,240,250,0.1)"
                  strokeWidth="1.5"
                  strokeDasharray="5 9"
                />

                {/* Short spokes — stop before card edges */}
                <path d="M500 345 L500 200" stroke="rgba(234,240,250,0.2)" strokeWidth="1.5" />
                <path d="M494 212 L500 198 L506 212" stroke={brand.accent} strokeWidth="1.5" />

                <path d="M500 345 L300 300" stroke="rgba(234,240,250,0.2)" strokeWidth="1.5" />
                <path d="M314 306 L298 298 L312 288" stroke={brand.accent} strokeWidth="1.5" />

                <path d="M500 345 L700 300" stroke="rgba(234,240,250,0.2)" strokeWidth="1.5" />
                <path d="M686 288 L702 298 L688 306" stroke={brand.accent} strokeWidth="1.5" />

                <path d="M500 345 L340 500" stroke="rgba(234,240,250,0.2)" strokeWidth="1.5" />
                <path d="M348 486 L338 504 L354 498" stroke={brand.accent} strokeWidth="1.5" />

                <path d="M500 345 L660 500" stroke="rgba(234,240,250,0.2)" strokeWidth="1.5" />
                <path d="M646 498 L662 504 L652 486" stroke={brand.accent} strokeWidth="1.5" />
              </svg>

              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <BrandHub brand={brand} />
              </div>

              {/* Engine — top, pulled in */}
              <div className="absolute left-1/2 top-[2%] z-10 w-70 -translate-x-1/2">
                <OrbitCard dashed>
                  <div className="font-mono text-[11px] tracking-[0.14em] text-[#AAB2C0]">
                    01 · ENGINE
                  </div>
                  <div className="mt-1.5 text-base font-medium text-[#EAF0FA]">DrishX engine</div>
                  <p className="mt-1.5 text-[12px] text-[#AAB2C0]">
                    Catalog · accounts · orders · dispatch
                  </p>
                </OrbitCard>
              </div>

              {/* Shop web — left, pulled in */}
              <div className="absolute left-[2%] top-[38%] z-10 w-60 -translate-y-1/2">
                <SurfaceCard
                  icon={Monitor}
                  title="Shop web"
                  meta={brand.domain}
                  accent={brand.accent}
                />
              </div>

              {/* Shop mobile — right, pulled in */}
              <div className="absolute right-[2%] top-[38%] z-10 w-60 -translate-y-1/2">
                <SurfaceCard
                  icon={Smartphone}
                  title="Shop mobile"
                  meta={brand.appName}
                  accent={brand.accent}
                />
              </div>

              {/* Brand admin — bottom left */}
              <div className="absolute bottom-[2%] left-[10%] z-10 w-60">
                <SurfaceCard
                  icon={LayoutDashboard}
                  title="Brand admin"
                  meta={adminHost}
                  accent={brand.accent}
                />
              </div>

              {/* Outcome — bottom right */}
              <div className="absolute bottom-[2%] right-[6%] z-10 w-75">
                <OrbitCard>
                  <div className="font-mono text-[11px] tracking-[0.14em] text-[#AAB2C0]">
                    04 · OUTCOME
                  </div>
                  <p className="mt-2 text-base font-medium leading-snug text-[#EAF0FA]">
                    Shops order under{" "}
                    <span
                      className="transition-colors duration-300"
                      style={{ color: brand.accent }}
                    >
                      {brand.name}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[12px] text-[#AAB2C0]">
                    DrishX stays invisible to the retailer.
                  </p>
                </OrbitCard>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
