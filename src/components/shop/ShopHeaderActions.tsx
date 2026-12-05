"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingBag, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ShopHeaderActions() {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function syncState() {
      try {
        const [cartRes, meRes] = await Promise.all([
          fetch("/api/cart", { cache: "no-store" }),
          fetch("/api/auth/me", { cache: "no-store" }),
        ]);
        if (cancelled) return;
        if (cartRes.ok) {
          const cartJson = (await cartRes.json()) as { data?: { total_quantity?: number } };
          setCartCount(cartJson.data?.total_quantity ?? 0);
        }
        setSignedIn(meRes.ok);
      } catch {
        // Non-blocking header sync.
      }
    }

    void syncState();
    const onUpdate = () => void syncState();
    window.addEventListener("zylvexa:cart-updated", onUpdate);
    window.addEventListener("zylvexa:auth-updated", onUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener("zylvexa:cart-updated", onUpdate);
      window.removeEventListener("zylvexa:auth-updated", onUpdate);
    };
  }, []);

  const isShopActive = pathname.startsWith("/shop");

  return (
    <div className="flex items-center gap-1.5">
      <Link
        href="/shop"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-navy/80 transition-colors hover:bg-light hover:text-navy",
          isShopActive && "bg-light text-navy",
        )}
      >
        <ShoppingBag className="size-4 text-brand" aria-hidden="true" />
        <span>Shop</span>
      </Link>
      <Button asChild variant="ghost" size="icon-lg" className="relative text-navy" aria-label="Shopping cart">
        <Link href="/cart">
          <ShoppingCart className="size-5" aria-hidden="true" />
          {cartCount > 0 ? (
            <span className="absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          ) : null}
        </Link>
      </Button>
      <Button
        asChild
        variant="ghost"
        size="icon-lg"
        className="text-navy"
        aria-label={signedIn ? "My account" : "Sign in"}
      >
        <Link href={signedIn ? "/account" : "/account/login"}>
          <User className={cn("size-5", signedIn && "text-brand")} aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}
