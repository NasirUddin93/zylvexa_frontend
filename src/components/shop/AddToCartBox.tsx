"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AddToCartBox({
  productId,
  maxStock,
  isInStock,
}: {
  productId: number;
  maxStock: number;
  isInStock: boolean;
}) {
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAdd() {
    if (!isInStock || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: productId, quantity }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setError(json?.error ?? "Unable to add to cart.");
        return;
      }
      setAdded(true);
      window.dispatchEvent(new Event("zylvexa:cart-updated"));
    } catch {
      setError("Network error while adding to cart.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-lg border border-border bg-white">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={!isInStock || quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex size-10 items-center justify-center text-navy disabled:opacity-40"
          >
            <Minus className="size-4" />
          </button>
          <span className="min-w-10 text-center text-sm font-semibold text-navy">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={!isInStock || quantity >= maxStock}
            onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}
            className="flex size-10 items-center justify-center text-navy disabled:opacity-40"
          >
            <Plus className="size-4" />
          </button>
        </div>

        <Button
          type="button"
          size="lg"
          disabled={!isInStock || submitting}
          onClick={handleAdd}
          className="h-10 min-w-44"
        >
          {added ? (
            <>
              <Check className="size-4" aria-hidden="true" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="size-4" aria-hidden="true" />
              {submitting ? "Adding…" : isInStock ? "Add to Cart" : "Out of Stock"}
            </>
          )}
        </Button>

        {added ? (
          <Button asChild variant="outline" size="lg" className="h-10">
            <Link href="/cart">View Cart</Link>
          </Button>
        ) : null}
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
