"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Package, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatMoney, shopImageUrl } from "@/lib/schemas/shop";
import type { ShopProductSummary } from "@/lib/shop/types";

export function ProductCard({
  product,
  currencySymbol = "৳",
}: {
  product: ShopProductSummary;
  currencySymbol?: string;
}) {
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const imgUrl = shopImageUrl(product.image_path);

  async function handleAddToCart() {
    if (!product.is_in_stock || adding) return;
    setAdding(true);
    setError(null);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: product.id, quantity: 1 }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setError(json?.error ?? "Could not add item.");
        return;
      }
      setAdded(true);
      window.dispatchEvent(new Event("zylvexa:cart-updated"));
      setTimeout(() => setAdded(false), 1800);
    } catch {
      setError("Network error.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <Card className="flex h-full flex-col justify-between transition-shadow hover:shadow-md">
      <div>
        <Link href={`/shop/${product.slug}`} className="relative block aspect-4/3 overflow-hidden bg-light">
          {imgUrl ? (
            <Image
              src={imgUrl}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-contain p-4 transition-transform duration-300 group-hover/card:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <Package className="size-12 opacity-40" aria-hidden="true" />
            </div>
          )}
          {product.discount_percentage ? (
            <Badge className="absolute top-3 left-3 bg-brand text-white">-{product.discount_percentage}%</Badge>
          ) : null}
          {!product.is_in_stock ? (
            <Badge variant="destructive" className="absolute top-3 right-3">
              Out of Stock
            </Badge>
          ) : (
            <Badge variant="secondary" className="absolute top-3 right-3 text-emerald-700">
              In Stock
            </Badge>
          )}
        </Link>
        <CardContent className="pt-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            {product.category ? <span>{product.category.name}</span> : null}
            {product.brand ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.brand.name}</span>
              </>
            ) : null}
          </div>
          <Link href={`/shop/${product.slug}`} className="mt-1.5 block">
            <h3 className="line-clamp-2 text-base font-semibold text-navy hover:text-brand">{product.name}</h3>
          </Link>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-lg font-bold text-navy">{formatMoney(product.effective_price, currencySymbol)}</span>
            {product.discount_price ? (
              <span className="text-sm text-muted-foreground line-through">
                {formatMoney(product.regular_price, currencySymbol)}
              </span>
            ) : null}
          </div>
          {error ? <p className="mt-2 text-xs text-destructive">{error}</p> : null}
        </CardContent>
      </div>
      <CardFooter className="grid grid-cols-2 gap-2 bg-transparent pt-0">
        <Button asChild variant="outline" size="sm" className="w-full">
          <Link href={`/shop/${product.slug}`}>View Details</Link>
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={!product.is_in_stock || adding}
          onClick={handleAddToCart}
          className="w-full"
        >
          {added ? (
            <>
              <Check className="size-4" aria-hidden="true" />
              Added
            </>
          ) : (
            <>
              <ShoppingCart className="size-4" aria-hidden="true" />
              {adding ? "Adding…" : "Add to Cart"}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
