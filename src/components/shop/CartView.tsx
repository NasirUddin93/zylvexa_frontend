"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Minus, Package, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney, shopImageUrl } from "@/lib/schemas/shop";
import type { CartSummary } from "@/lib/shop/types";

export function CartView({ currencySymbol = "৳" }: { currencySymbol?: string }) {
  const router = useRouter();
  const [cart, setCart] = useState<CartSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as { data?: CartSummary };
        setCart(json.data ?? null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCart();
  }, [loadCart]);

  async function updateQuantity(productId: number, quantity: number) {
    setBusyId(productId);
    setError(null);
    try {
      const res = await fetch(`/api/cart/${productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; data?: CartSummary; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setError(json?.error ?? "Unable to update cart.");
        return;
      }
      if (json.data) setCart(json.data);
      window.dispatchEvent(new Event("zylvexa:cart-updated"));
    } finally {
      setBusyId(null);
    }
  }

  async function removeItem(productId: number) {
    setBusyId(productId);
    setError(null);
    try {
      const res = await fetch(`/api/cart/${productId}`, { method: "DELETE" });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; data?: CartSummary } | null;
      if (res.ok && json?.data) {
        setCart(json.data);
        window.dispatchEvent(new Event("zylvexa:cart-updated"));
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleProceedToCheckout() {
    if (!cart || cart.items.length === 0 || cart.has_stock_issues) return;
    setCheckingOut(true);
    try {
      const meRes = await fetch("/api/auth/me", { cache: "no-store" });
      if (meRes.ok) {
        router.push("/checkout");
      } else {
        router.push("/account/login?redirect=/checkout");
      }
    } finally {
      setCheckingOut(false);
    }
  }

  if (loading) {
    return <p className="py-12 text-center text-sm text-muted-foreground">Loading your shopping cart…</p>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-border bg-light/40 p-12 text-center">
        <ShoppingCart className="mx-auto size-12 text-muted-foreground opacity-50" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-semibold text-navy">Your cart is empty</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Browse our IT hardware catalog to add barcode printers, scanners, or POS equipment.
        </p>
        <Button asChild className="mt-6">
          <Link href="/shop">Browse Hardware Shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      <div className="space-y-4">
        {error ? (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        ) : null}

        {cart.has_stock_issues ? (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            One or more items in your cart exceed available stock or are out of stock. Please adjust quantities before
            checkout.
          </div>
        ) : null}

        {cart.items.map((item) => {
          const img = shopImageUrl(item.image_path);
          const busy = busyId === item.product_id;
          return (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-white p-4 sm:flex-row sm:items-center"
            >
              <Link
                href={`/shop/${item.slug}`}
                className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-light"
              >
                {img ? (
                  <Image src={img} alt={item.name} fill sizes="80px" className="object-contain p-2" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    <Package className="size-8 opacity-40" />
                  </div>
                )}
              </Link>

              <div className="min-w-0 flex-1 space-y-1">
                <Link href={`/shop/${item.slug}`} className="font-semibold text-navy hover:text-brand">
                  {item.name}
                </Link>
                <p className="text-xs text-muted-foreground">SKU: {item.sku}</p>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-navy">{formatMoney(item.unit_price, currencySymbol)}</span>
                  {Number.parseFloat(item.line_discount) > 0 ? (
                    <span className="text-xs text-muted-foreground line-through">
                      {formatMoney(item.regular_price, currencySymbol)}
                    </span>
                  ) : null}
                </div>
                {!item.is_available ? (
                  <p className="text-xs font-medium text-destructive">Only {item.stock_quantity} unit(s) available</p>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="inline-flex items-center rounded-lg border border-border">
                  <button
                    type="button"
                    aria-label={`Decrease quantity for ${item.name}`}
                    disabled={busy || item.quantity <= 1}
                    onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                    className="flex size-8 items-center justify-center text-navy disabled:opacity-40"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-semibold text-navy">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity for ${item.name}`}
                    disabled={busy || item.quantity >= item.stock_quantity}
                    onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                    className="flex size-8 items-center justify-center text-navy disabled:opacity-40"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>

                <div className="w-28 text-right font-bold text-navy">
                  {formatMoney(item.line_total, currencySymbol)}
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  disabled={busy}
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeItem(item.product_id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Items ({cart.total_quantity})</span>
            <span className="font-medium text-navy">{formatMoney(cart.regular_subtotal, currencySymbol)}</span>
          </div>
          {Number.parseFloat(cart.discount_total) > 0 ? (
            <div className="flex justify-between text-emerald-700">
              <span>Product Discounts</span>
              <span>-{formatMoney(cart.discount_total, currencySymbol)}</span>
            </div>
          ) : null}
          <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-navy">
            <span>Payable Subtotal</span>
            <span>{formatMoney(cart.payable_total, currencySymbol)}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Delivery charge is calculated at checkout based on your delivery zone.
          </p>
        </CardContent>
        <CardFooter className="flex-col gap-2 bg-transparent pt-2">
          <Button
            type="button"
            size="lg"
            disabled={cart.has_stock_issues || checkingOut}
            onClick={handleProceedToCheckout}
            className="w-full"
          >
            {checkingOut ? "Checking account…" : "Proceed to Checkout"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
