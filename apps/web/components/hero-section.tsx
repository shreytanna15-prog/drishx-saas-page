"use client"

import * as React from "react"
import {
  ArrowRight,
  AlertTriangle,
  BarChart3,
  ClipboardList,
  FlaskConical,
  Home,
  Package,
  Settings,
  ShoppingCart,
  Store,
  Truck,
  Users,
  Warehouse,
} from "lucide-react"

type OrderRow = {
  id: string
  shop: string
  status: string
  statusTone: "amber" | "green" | "blue" | "muted"
  amount: string
  when: string
}

type Tenant = {
  name: string
  tagline: string
  domain: string
  initials: string
  accent: string
  adminName: string
  adminRole: string
  clients: string
  staff: string
  updated: string
  kpis: { label: string; value: string; accent?: boolean }[]
  attention: { label: string; count: string }[]
  pipeline: { label: string; count: number; max: number }[]
  orders: OrderRow[]
}

const TENANTS: Tenant[] = [
  {
    name: "Partner Lens Co.",
    tagline: "Optical ERP",
    domain: "admin.partnerlens.com",
    initials: "PL",
    accent: "#F0A132",
    adminName: "Ravi Mehta",
    adminRole: "Brand admin",
    clients: "186",
    staff: "24",
    updated: "04 Dec, 02:18",
    kpis: [
      { label: "Orders", value: "1,284" },
      { label: "GMV", value: "₹42.6L" },
      { label: "Open pipeline", value: "312" },
      { label: "Awaiting procurement", value: "47", accent: true },
      { label: "Unpaid invoices", value: "₹6.1L" },
      { label: "Open returns", value: "18" },
    ],
    attention: [
      { label: "Low / OOS stock", count: "63" },
      { label: "In transit", count: "41" },
      { label: "Unpaid invoices", count: "29" },
    ],
    pipeline: [
      { label: "Confirmed", count: 86, max: 110 },
      { label: "In pick", count: 54, max: 110 },
      { label: "QC", count: 38, max: 110 },
      { label: "Dispatched", count: 110, max: 110 },
      { label: "Delivered", count: 72, max: 110 },
    ],
    orders: [
      {
        id: "ORD-4821",
        shop: "City Eye Care",
        status: "In pick",
        statusTone: "amber",
        amount: "₹12,480",
        when: "04 Dec, 01:42",
      },
      {
        id: "ORD-4820",
        shop: "Lens Hub Surat",
        status: "Dispatched",
        statusTone: "blue",
        amount: "₹8,920",
        when: "04 Dec, 01:18",
      },
      {
        id: "ORD-4819",
        shop: "Vision Mart",
        status: "QC",
        statusTone: "amber",
        amount: "₹21,150",
        when: "03 Dec, 22:05",
      },
      {
        id: "ORD-4818",
        shop: "Optic Zone",
        status: "Delivered",
        statusTone: "green",
        amount: "₹5,640",
        when: "03 Dec, 19:40",
      },
      {
        id: "ORD-4817",
        shop: "ClearView Optics",
        status: "Confirmed",
        statusTone: "muted",
        amount: "₹15,200",
        when: "03 Dec, 18:12",
      },
    ],
  },
  {
    name: "Apex Optics",
    tagline: "Optical ERP",
    domain: "ops.apexoptics.in",
    initials: "AO",
    accent: "#5B8DEF",
    adminName: "Neha Shah",
    adminRole: "Ops lead",
    clients: "94",
    staff: "16",
    updated: "04 Dec, 01:55",
    kpis: [
      { label: "Orders", value: "742" },
      { label: "GMV", value: "₹28.1L" },
      { label: "Open pipeline", value: "198" },
      { label: "Awaiting procurement", value: "22", accent: true },
      { label: "Unpaid invoices", value: "₹3.4L" },
      { label: "Open returns", value: "9" },
    ],
    attention: [
      { label: "Procurement", count: "22" },
      { label: "GST pending", count: "7" },
      { label: "Critical shortages", count: "4" },
    ],
    pipeline: [
      { label: "Confirmed", count: 48, max: 80 },
      { label: "In pick", count: 33, max: 80 },
      { label: "QC", count: 21, max: 80 },
      { label: "Dispatched", count: 80, max: 80 },
      { label: "Delivered", count: 55, max: 80 },
    ],
    orders: [
      {
        id: "AO-2190",
        shop: "Focus Optics",
        status: "QC",
        statusTone: "amber",
        amount: "₹9,180",
        when: "04 Dec, 01:30",
      },
      {
        id: "AO-2189",
        shop: "Eye World",
        status: "Dispatched",
        statusTone: "blue",
        amount: "₹14,760",
        when: "04 Dec, 00:58",
      },
      {
        id: "AO-2188",
        shop: "Spec Lab",
        status: "In pick",
        statusTone: "amber",
        amount: "₹6,420",
        when: "03 Dec, 23:14",
      },
      {
        id: "AO-2187",
        shop: "Prime Vision",
        status: "Delivered",
        statusTone: "green",
        amount: "₹11,050",
        when: "03 Dec, 20:22",
      },
      {
        id: "AO-2186",
        shop: "Lens Cartel",
        status: "Confirmed",
        statusTone: "muted",
        amount: "₹17,880",
        when: "03 Dec, 17:48",
      },
    ],
  },
  {
    name: "NexVision Group",
    tagline: "Optical ERP",
    domain: "console.nexvision.com",
    initials: "NV",
    accent: "#34D399",
    adminName: "Amit Kulkarni",
    adminRole: "Plant admin",
    clients: "310",
    staff: "48",
    updated: "04 Dec, 02:04",
    kpis: [
      { label: "Orders", value: "2,106" },
      { label: "GMV", value: "₹71.8L" },
      { label: "Open pipeline", value: "524" },
      { label: "Awaiting procurement", value: "81", accent: true },
      { label: "Unpaid invoices", value: "₹11.2L" },
      { label: "Open returns", value: "33" },
    ],
    attention: [
      { label: "In transit", count: "96" },
      { label: "Low / OOS stock", count: "112" },
      { label: "Open returns", count: "33" },
    ],
    pipeline: [
      { label: "Confirmed", count: 140, max: 180 },
      { label: "In pick", count: 98, max: 180 },
      { label: "QC", count: 64, max: 180 },
      { label: "Dispatched", count: 180, max: 180 },
      { label: "Delivered", count: 122, max: 180 },
    ],
    orders: [
      {
        id: "NV-9054",
        shop: "Metro Opticals",
        status: "Dispatched",
        statusTone: "blue",
        amount: "₹24,300",
        when: "04 Dec, 01:51",
      },
      {
        id: "NV-9053",
        shop: "North Lens Depot",
        status: "In pick",
        statusTone: "amber",
        amount: "₹18,640",
        when: "04 Dec, 01:09",
      },
      {
        id: "NV-9052",
        shop: "Frame & Focus",
        status: "QC",
        statusTone: "amber",
        amount: "₹7,990",
        when: "03 Dec, 22:40",
      },
      {
        id: "NV-9051",
        shop: "Sightline Co.",
        status: "Delivered",
        statusTone: "green",
        amount: "₹13,270",
        when: "03 Dec, 19:05",
      },
      {
        id: "NV-9050",
        shop: "Urban Specs",
        status: "Confirmed",
        statusTone: "muted",
        amount: "₹31,450",
        when: "03 Dec, 16:33",
      },
    ],
  },
]

const NAV = [
  { section: null, items: [{ label: "Dashboard", icon: Home, active: true }] },
  {
    section: "Order Management",
    items: [
      { label: "Orders", icon: ShoppingCart },
      { label: "Rx Orders", icon: FlaskConical },
      { label: "Dispatch", icon: Truck },
    ],
  },
  {
    section: "Inventory",
    items: [
      { label: "Stock", icon: Warehouse },
      { label: "Products", icon: Package },
    ],
  },
  {
    section: "Client & CRM",
    items: [
      { label: "Clients", icon: Store },
      { label: "Users", icon: Users },
    ],
  },
  {
    section: "System",
    items: [
      { label: "Reports", icon: BarChart3 },
      { label: "Settings", icon: Settings },
    ],
  },
] as const

function statusClass(tone: OrderRow["statusTone"]) {
  if (tone === "green") return "bg-emerald-500/15 text-emerald-400"
  if (tone === "blue") return "bg-sky-500/15 text-sky-400"
  if (tone === "amber") return "bg-[#F0A132]/15 text-[#F0A132]"
  return "bg-white/8 text-[#AAB2C0]"
}

export function HeroSection() {
  const [tenantIndex, setTenantIndex] = React.useState(0)
  const tenant = TENANTS[tenantIndex] as Tenant

  React.useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return

    const id = window.setInterval(() => {
      setTenantIndex((i) => (i + 1) % TENANTS.length)
    }, 4200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section className="relative w-full overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-105 bg-[radial-gradient(ellipse_at_50%_0%,rgba(240,161,50,0.10),transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-[13px] font-medium tracking-wide text-[#F0A132]">
            White-label admin for lens brands
          </p>
          <h1 className="mb-5 text-4xl font-medium tracking-tight text-[#EAF0FA] sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
            Your brand. Our wholesale engine.
          </h1>
          <p className="mx-auto mb-8 max-w-lg text-base leading-relaxed text-[#AAB2C0] sm:text-lg">
            Run catalog, shop accounts, orders, and dispatch in an admin panel that wears your name.
            Shops still get web and mobile apps under your brand.
          </p>
          <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
            <a
              className="inline-flex items-center justify-center rounded-md bg-[#F0A132] px-5 py-2.5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#E8941F]"
              href="#demo"
            >
              Book a demo
            </a>
            <a
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-5 py-2.5 text-sm font-medium text-[#EAF0FA] transition-colors hover:border-white/20 hover:bg-white/3"
              href="#product"
            >
              See product
              <ArrowRight className="h-3.5 w-3.5 text-[#AAB2C0]" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B0F14] shadow-[0_40px_100px_rgba(0,0,0,0.55)]">
            {/* Window chrome */}
            <div className="flex h-10 items-center gap-3 border-b border-white/6 bg-[#0A0E15] px-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <div className="flex min-w-0 flex-1 items-center justify-center">
                <div className="truncate rounded-md border border-white/6 bg-[#0B0F14] px-3 py-1 font-mono text-[11px] text-[#AAB2C0] transition-all duration-500">
                  {tenant.domain}
                </div>
              </div>
              <span className="hidden text-[10px] tracking-wide text-[#AAB2C0]/70 sm:inline">
                ADMIN
              </span>
            </div>

            <div className="grid min-h-130 md:grid-cols-[240px_1fr]">
              {/* Sidebar */}
              <aside className="hidden border-r border-white/6 bg-[#0F1620] md:flex md:flex-col">
                <div className="flex h-14 items-center gap-2.5 border-b border-white/6 px-4">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold text-[#0B0F14] transition-colors duration-500"
                    style={{ backgroundColor: tenant.accent }}
                  >
                    {tenant.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold tracking-tight text-[#EAF0FA] transition-all duration-500">
                      {tenant.name}
                    </div>
                    <div className="text-[11px] font-medium tracking-wide text-[#AAB2C0]/70">
                      {tenant.tagline}
                    </div>
                  </div>
                </div>

                <nav className="flex-1 space-y-3 overflow-hidden px-2 py-3">
                  {NAV.map((group, gi) => (
                    <div key={group.section ?? `g-${gi}`}>
                      {group.section ? (
                        <div className="mb-1 px-2 text-[10px] font-semibold tracking-[0.14em] text-[#AAB2C0]/45 uppercase">
                          {group.section}
                        </div>
                      ) : null}
                      <div className="space-y-0.5">
                        {group.items.map((item) => {
                          const Icon = item.icon
                          const active = "active" in item && item.active
                          return (
                            <div
                              key={item.label}
                              className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[12px] ${
                                active
                                  ? "font-medium text-[#0B0F14]"
                                  : "text-[#AAB2C0]/85"
                              }`}
                              style={
                                active
                                  ? { backgroundColor: tenant.accent }
                                  : undefined
                              }
                            >
                              <Icon className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">{item.label}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </nav>

                <div className="border-t border-white/6 px-4 py-3 text-[10px] text-[#AAB2C0]/45">
                  © {tenant.name.split(" ")[0]} ERP
                </div>
              </aside>

              {/* Main */}
              <div className="flex min-w-0 flex-col bg-[#0B0F14]">
                <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-white/6 bg-[#0F1620]/80 px-4 backdrop-blur">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#EAF0FA]">Dashboard</p>
                    <p className="truncate text-xs text-[#AAB2C0]">
                      Operations overview · {tenant.clients} clients · {tenant.staff} staff
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    <div className="hidden text-right sm:block">
                      <p className="text-xs font-medium text-[#EAF0FA] transition-all duration-500">
                        {tenant.adminName}
                      </p>
                      <p className="text-[10px] text-[#AAB2C0]">{tenant.adminRole}</p>
                    </div>
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold text-[#0B0F14] transition-colors duration-500"
                      style={{ backgroundColor: tenant.accent }}
                    >
                      {tenant.adminName
                        .split(" ")
                        .map((p) => p[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                  </div>
                </header>

                <div className="flex-1 space-y-4 overflow-hidden p-4 sm:p-5">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium tracking-wide text-[#AAB2C0] uppercase">
                        Dashboard
                      </p>
                      <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-[#EAF0FA]">
                        Operations overview
                      </h2>
                      <p className="mt-1 text-[11px] text-[#AAB2C0]">
                        Updated {tenant.updated} IST
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-lg border border-white/8 bg-[#0F1620] p-1">
                      {["Today", "7 days", "30 days"].map((label, i) => (
                        <span
                          key={label}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                            i === 1 ? "text-[#0B0F14]" : "text-[#AAB2C0]"
                          }`}
                          style={i === 1 ? { backgroundColor: tenant.accent } : undefined}
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                    {tenant.kpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className={`rounded-xl border p-3 transition-colors duration-500 ${
                          kpi.accent
                            ? "border-transparent"
                            : "border-white/8 bg-[#0F1620]"
                        }`}
                        style={
                          kpi.accent
                            ? {
                                backgroundColor: `${tenant.accent}18`,
                                borderColor: `${tenant.accent}40`,
                              }
                            : undefined
                        }
                      >
                        <p className="text-[10px] tracking-wide text-[#AAB2C0] uppercase">
                          {kpi.label}
                        </p>
                        <p
                          className="mt-1.5 text-lg font-semibold tabular-nums text-[#EAF0FA] sm:text-xl"
                          style={kpi.accent ? { color: tenant.accent } : undefined}
                        >
                          {kpi.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="mb-2 text-[10px] font-medium tracking-wide text-[#AAB2C0] uppercase">
                      Needs attention
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tenant.attention.map((chip) => (
                        <span
                          key={chip.label}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/8 bg-[#0F1620] px-2.5 py-1 text-[11px] text-[#EAF0FA]"
                        >
                          <AlertTriangle
                            className="h-3 w-3"
                            style={{ color: tenant.accent }}
                          />
                          {chip.label}
                          <span
                            className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold text-[#0B0F14]"
                            style={{ backgroundColor: tenant.accent }}
                          >
                            {chip.count}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-3 lg:grid-cols-5">
                    <div className="rounded-xl border border-white/8 bg-[#0F1620] p-3 lg:col-span-2">
                      <div className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-[#EAF0FA]">
                        <ClipboardList className="h-3.5 w-3.5 text-[#AAB2C0]" />
                        Order pipeline
                      </div>
                      <p className="mb-3 text-[11px] text-[#AAB2C0]">
                        Live status counts across all orders
                      </p>
                      <div className="space-y-2">
                        {tenant.pipeline.map((row) => (
                          <div key={row.label} className="grid grid-cols-[72px_1fr_28px] items-center gap-2">
                            <span className="truncate text-[11px] text-[#AAB2C0]">
                              {row.label}
                            </span>
                            <div className="h-1.5 overflow-hidden rounded-full bg-white/6">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{
                                  width: `${Math.max(8, (row.count / row.max) * 100)}%`,
                                  backgroundColor: tenant.accent,
                                }}
                              />
                            </div>
                            <span className="text-right text-[11px] tabular-nums text-[#EAF0FA]">
                              {row.count}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-white/8 bg-[#0F1620] lg:col-span-3">
                      <div className="flex items-center justify-between border-b border-white/6 px-3 py-2.5">
                        <p className="text-sm font-semibold text-[#EAF0FA]">Recent orders</p>
                        <span className="text-[11px] text-[#AAB2C0]">View all</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-105 text-left text-[11px]">
                          <thead>
                            <tr className="border-b border-white/6 text-[#AAB2C0]">
                              <th className="px-3 py-2 font-medium">Order</th>
                              <th className="px-3 py-2 font-medium">Shop</th>
                              <th className="px-3 py-2 font-medium">Status</th>
                              <th className="px-3 py-2 font-medium">Amount</th>
                              <th className="px-3 py-2 font-medium">When</th>
                            </tr>
                          </thead>
                          <tbody>
                            {tenant.orders.map((row) => (
                              <tr
                                key={row.id}
                                className="border-b border-white/4 text-[#EAF0FA] last:border-0"
                              >
                                <td className="px-3 py-2 font-mono tabular-nums">{row.id}</td>
                                <td className="px-3 py-2">{row.shop}</td>
                                <td className="px-3 py-2">
                                  <span
                                    className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${statusClass(row.statusTone)}`}
                                  >
                                    {row.status}
                                  </span>
                                </td>
                                <td className="px-3 py-2 tabular-nums">{row.amount}</td>
                                <td className="px-3 py-2 text-[#AAB2C0]">{row.when}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-center gap-3">
            <div className="flex items-center justify-center gap-2">
              {TENANTS.map((t, i) => (
                <button
                  key={t.initials}
                  type="button"
                  aria-label={`Show ${t.name} admin`}
                  onClick={() => setTenantIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === tenantIndex
                      ? "w-6 bg-[#F0A132]"
                      : "w-1.5 bg-white/20 hover:bg-white/35"
                  }`}
                />
              ))}
            </div>
            <p className="text-center text-[12px] text-[#AAB2C0]">
              Same admin engine · different brand, accent, users, and live data
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
