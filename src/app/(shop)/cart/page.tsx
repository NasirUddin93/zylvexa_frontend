import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { CartView } from "@/components/shop/CartView";
import { getShopStatus } from "@/lib/shop/backend-client";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your selected IT hardware items before proceeding to checkout.",
};

async function CartPageContent() {
  const status = await getShopStatus();
  return <CartView currencySymbol={status.currency_symbol || "৳"} />;
}

export default function CartPage() {
  return (
    <>
      <PageHero
        eyebrow="Zylvexa Shop"
        title="Your Shopping Cart"
        description="Review quantities, discounts, and stock availability before checkout."
      />
      <div className="container-page py-12">
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading cart…</p>}>
          <CartPageContent />
        </Suspense>
      </div>
    </>
  );
}
