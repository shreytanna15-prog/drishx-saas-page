const TILES = [
  {
    title: "Catalog and stock",
    body: "Power matrices, coatings, and live blanks shops can trust before they order.",
    span: "md:col-span-2 md:row-span-2",
    visual: "matrix",
  },
  {
    title: "Shop accounts",
    body: "Onboard retailers once. Same account on web and mobile.",
    span: "md:col-span-1",
    visual: "accounts",
  },
  {
    title: "Orders",
    body: "Counter entry for Rx and stock, synced to your ops queue.",
    span: "md:col-span-1",
    visual: "orders",
  },
  {
    title: "Dispatch and ops",
    body: "Lab pick, QC, and courier updates your team already runs.",
    span: "md:col-span-2",
    visual: "dispatch",
  },
] as const

function TileVisual({ kind }: { kind: (typeof TILES)[number]["visual"] }) {
  if (kind === "matrix") {
    return (
      <div className="mt-8 grid grid-cols-4 gap-1.5">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`h-8 rounded-md ${
              i % 5 === 0
                ? "bg-[#F0A132]/25"
                : i % 3 === 0
                  ? "bg-white/4"
                  : "bg-[#34D399]/15"
            }`}
          />
        ))}
      </div>
    )
  }
  if (kind === "accounts") {
    return (
      <div className="mt-6 space-y-2">
        {["City Eye Care", "Lens Hub Surat", "Vision Mart"].map((name) => (
          <div
            key={name}
            className="flex items-center justify-between rounded-md border border-white/6 bg-[#0B0F14] px-3 py-2 text-[11px]"
          >
            <span className="text-[#EAF0FA]">{name}</span>
            <span className="text-[#34D399]">Active</span>
          </div>
        ))}
      </div>
    )
  }
  if (kind === "orders") {
    return (
      <div className="mt-6 rounded-md border border-white/6 bg-[#0B0F14] p-3 font-mono text-[11px] text-[#AAB2C0]">
        <div className="text-[#EAF0FA]">ORD-1842</div>
        <div className="mt-1">-2.25 / -2.00 · 1.56 HC</div>
        <div className="mt-2 text-[#F0A132]">In pick</div>
      </div>
    )
  }
  return (
    <div className="mt-6 flex gap-2">
      {["Pick", "QC", "Out"].map((step, i) => (
        <div
          key={step}
          className={`flex-1 rounded-md border px-2 py-3 text-center text-[11px] ${
            i === 1
              ? "border-[#F0A132]/40 bg-[#F0A132]/10 text-[#F0A132]"
              : "border-white/6 bg-[#0B0F14] text-[#AAB2C0]"
          }`}
        >
          {step}
        </div>
      ))}
    </div>
  )
}

export function ProductSection() {
  return (
    <section className="w-full px-6 py-24 lg:px-8" id="product">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-xl">
          <h2 className="text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl">
            The wholesale stack shops already expect.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#AAB2C0]">
            One engine for catalog, accounts, orders, and dispatch. Ready to wear your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:grid-rows-2">
          {TILES.map((tile) => (
            <div
              key={tile.title}
              className={`${tile.span} rounded-2xl border border-white/8 bg-[#0F1620] p-6 transition-colors hover:border-white/15`}
            >
              <h3 className="text-base font-medium text-[#EAF0FA]">{tile.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#AAB2C0]">{tile.body}</p>
              <TileVisual kind={tile.visual} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
