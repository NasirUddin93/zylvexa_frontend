import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { ProductCard } from "@/components/shop/ProductCard";
import { ShopCatalogFilters } from "@/components/shop/ShopCatalogFilters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fetchBrands, fetchCategories, fetchProducts, getShopStatus } from "@/lib/shop/backend-client";

export const metadata: Metadata = {
  title: "IT Hardware Shop",
  description:
    "Browse barcode printers, POS printers, barcode scanners, RFID readers, thermal printers, and business automation hardware from Zylvexa.",
};

async function ShopCatalogContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParamsPromise;
  const pick = (key: string) => (typeof raw[key] === "string" ? raw[key] : undefined);

  const query = {
    q: pick("q"),
    category: pick("category"),
    brand: pick("brand"),
    min_price: pick("min_price"),
    max_price: pick("max_price"),
    sort: pick("sort"),
    page: pick("page"),
  };

  const isDefaultView =
    !query.q &&
    !query.category &&
    !query.brand &&
    !query.min_price &&
    !query.max_price &&
    (!query.page || query.page === "1");

  const [status, categories, brands, catalog, featured] = await Promise.all([
    getShopStatus(),
    fetchCategories(),
    fetchBrands(),
    fetchProducts(query),
    isDefaultView
      ? fetchProducts({ featured: "1", per_page: "4" })
      : Promise.resolve({ items: [], meta: { current_page: 1, last_page: 1, per_page: 4, total: 0 } }),
  ]);

  const symbol = status.currency_symbol || "৳";

  return (
    <div className="container-page space-y-12 py-12">
      {isDefaultView && featured.items.length > 0 ? (
        <section aria-labelledby="featured-heading" className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Badge variant="secondary" className="mb-2 text-brand">
                Featured Hardware
              </Badge>
              <h2 id="featured-heading" className="text-2xl font-bold text-navy">
                Popular Business Automation Devices
              </h2>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.items.map((product) => (
              <ProductCard key={product.id} product={product} currencySymbol={symbol} />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="catalog-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="catalog-heading" className="text-2xl font-bold text-navy">
              All Products
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Showing {catalog.items.length} of {catalog.meta.total} products
            </p>
          </div>
          {categories.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              <Link
                href="/shop"
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${!query.category ? "border-brand bg-brand text-white" : "border-border bg-white text-navy hover:bg-light"}`}
              >
                All
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${query.category === cat.slug ? "border-brand bg-brand text-white" : "border-border bg-white text-navy hover:bg-light"}`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <ShopCatalogFilters categories={categories} brands={brands} initial={query} />

        {catalog.items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-light/40 p-12 text-center">
            <p className="text-base font-medium text-navy">No products matched your filters.</p>
            <p className="mt-1 text-sm text-muted-foreground">Try clearing your search or choosing another category.</p>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/shop">Reset filters</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {catalog.items.map((product) => (
              <ProductCard key={product.id} product={product} currencySymbol={symbol} />
            ))}
          </div>
        )}

        {catalog.meta.last_page > 1 ? (
          <div className="flex items-center justify-center gap-2 pt-4">
            {Array.from({ length: catalog.meta.last_page }, (_, idx) => idx + 1).map((pageNum) => {
              const sp = new URLSearchParams();
              for (const [k, v] of Object.entries(query)) {
                if (v && k !== "page") sp.set(k, v);
              }
              sp.set("page", String(pageNum));
              const active = pageNum === catalog.meta.current_page;
              return (
                <Button key={pageNum} asChild variant={active ? "default" : "outline"} size="sm">
                  <Link href={`/shop?${sp.toString()}`}>{pageNum}</Link>
                </Button>
              );
            })}
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <>
      <PageHero
        eyebrow="Zylvexa Hardware Store"
        title="IT Hardware & Automation Equipment"
        description="Genuine barcode printers, POS printers, scanners, RFID readers, and accessories ready for retail, warehouse, and enterprise deployments."
      />
      <Suspense fallback={<div className="container-page py-12 text-sm text-muted-foreground">Loading products…</div>}>
        <ShopCatalogContent searchParamsPromise={searchParams} />
      </Suspense>
    </>
  );
}
