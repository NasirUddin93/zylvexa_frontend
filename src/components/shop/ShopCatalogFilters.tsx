"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ShopBrand, ShopCategory } from "@/lib/shop/types";

type FilterState = {
  q?: string;
  category?: string;
  brand?: string;
  min_price?: string;
  max_price?: string;
  sort?: string;
};

export function ShopCatalogFilters({
  categories,
  brands,
  initial,
}: {
  categories: ShopCategory[];
  brands: ShopBrand[];
  initial: FilterState;
}) {
  const router = useRouter();
  const [search, setSearch] = useState(initial.q ?? "");
  const [minPrice, setMinPrice] = useState(initial.min_price ?? "");
  const [maxPrice, setMaxPrice] = useState(initial.max_price ?? "");

  function navigateWith(overrides: Partial<FilterState>) {
    const merged: FilterState = {
      q: search || undefined,
      category: initial.category,
      brand: initial.brand,
      min_price: minPrice || undefined,
      max_price: maxPrice || undefined,
      sort: initial.sort,
      ...overrides,
    };
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(merged)) {
      if (v) params.set(k, v);
    }
    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop");
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    navigateWith({ q: search || undefined, min_price: minPrice || undefined, max_price: maxPrice || undefined });
  }

  const hasFilters = Boolean(
    initial.q || initial.category || initial.brand || initial.min_price || initial.max_price || initial.sort,
  );

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-light/50 p-4 sm:p-5">
      <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search barcode printers, scanners, SKU..."
            className="bg-white pl-9"
            aria-label="Search products"
          />
        </div>

        <select
          aria-label="Filter by category"
          value={initial.category ?? ""}
          onChange={(e) => navigateWith({ category: e.target.value || undefined })}
          className="h-9 rounded-md border border-input bg-white px-3 text-sm text-navy"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name} ({cat.products_count})
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by brand"
          value={initial.brand ?? ""}
          onChange={(e) => navigateWith({ brand: e.target.value || undefined })}
          className="h-9 rounded-md border border-input bg-white px-3 text-sm text-navy"
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.slug}>
              {brand.name} ({brand.products_count})
            </option>
          ))}
        </select>

        <select
          aria-label="Sort products"
          value={initial.sort ?? "featured"}
          onChange={(e) => navigateWith({ sort: e.target.value })}
          className="h-9 rounded-md border border-input bg-white px-3 text-sm text-navy"
        >
          <option value="featured">Featured</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <form onSubmit={onSubmit} className="flex flex-wrap items-center gap-2">
          <Input
            type="number"
            min={0}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min price"
            className="h-8 w-28 bg-white text-xs"
            aria-label="Minimum price"
          />
          <span className="text-xs text-muted-foreground">to</span>
          <Input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max price"
            className="h-8 w-28 bg-white text-xs"
            aria-label="Maximum price"
          />
          <Button type="submit" size="sm" variant="secondary" className="h-8">
            Apply
          </Button>
        </form>

        {hasFilters ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearch("");
              setMinPrice("");
              setMaxPrice("");
              router.push("/shop");
            }}
            className="h-8 text-xs text-muted-foreground"
          >
            <X className="size-3.5" aria-hidden="true" />
            Clear filters
          </Button>
        ) : null}
      </div>
    </div>
  );
}
