import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Product } from "@/types/content";

export function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon;
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-white p-7 shadow-sm shadow-navy/5 transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg hover:shadow-navy/10">
      <div className="flex items-center justify-between">
        <span className="flex size-12 items-center justify-center rounded-xl bg-linear-to-br from-brand to-cyan text-white shadow-md shadow-brand/20">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="rounded-full bg-light px-3 py-1 text-xs font-medium text-navy/70">{product.category}</span>
      </div>
      <h3 className="mt-6 text-xl font-semibold">
        <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {product.shortName}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
      <ul className="mt-5 flex flex-col gap-2">
        {product.highlights.slice(0, 3).map((highlight) => (
          <li key={highlight} className="flex items-start gap-2 text-sm text-navy/80">
            <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
            {highlight}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-brand">
        Explore {product.shortName}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </article>
  );
}
