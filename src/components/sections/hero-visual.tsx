import { BedDouble, Building2, ShoppingCart, Store } from "lucide-react";

const bars = [38, 52, 44, 66, 58, 74, 69, 88, 80, 92];

/**
 * Abstract product dashboard illustration rendered in markup (no image request),
 * representing connected Zylvexa products.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[2rem] bg-linear-to-br from-brand/20 via-cyan/10 to-transparent blur-2xl" />
      <div className="relative rounded-2xl border border-border bg-white p-4 shadow-2xl shadow-navy/15 sm:p-5">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 h-5 flex-1 rounded-md bg-light" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: "Revenue", value: "+24%", tone: "text-brand" },
            { label: "Orders", value: "1,284", tone: "text-navy" },
            { label: "Stock health", value: "98%", tone: "text-[#0a9c6b]" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-light/60 p-3">
              <p className="text-[10px] font-medium text-muted-foreground sm:text-xs">{stat.label}</p>
              <p className={`mt-1 text-base font-bold sm:text-lg ${stat.tone}`}>{stat.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-border p-4">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-24 rounded bg-navy/15" />
            <span className="h-2.5 w-12 rounded bg-brand/30" />
          </div>
          <div className="mt-4 flex h-28 items-end gap-2">
            {bars.map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t-md bg-linear-to-t from-brand to-cyan"
                style={{ height: `${height}%`, opacity: 0.55 + index * 0.045 }}
              />
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[
            { icon: ShoppingCart, label: "POS" },
            { icon: Building2, label: "ERP" },
            { icon: Store, label: "Commerce" },
            { icon: BedDouble, label: "Hotel" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-xl border border-border p-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-brand">
                <Icon className="size-4" />
              </span>
              <span className="text-sm font-semibold text-navy">{label}</span>
              <span className="ml-auto size-2 rounded-full bg-[#28c840]" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-border bg-white px-4 py-3 shadow-xl shadow-navy/10 sm:block">
        <p className="text-xs text-muted-foreground">All systems</p>
        <p className="text-sm font-semibold text-navy">Connected &amp; in sync</p>
      </div>
    </div>
  );
}
