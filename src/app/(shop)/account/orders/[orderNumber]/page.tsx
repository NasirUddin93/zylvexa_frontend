import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { OrderDetailView } from "@/components/shop/OrderDetailView";
import { callShopBackend, getShopStatus } from "@/lib/shop/backend-client";
import { readShopCookies } from "@/lib/shop/cookies";
import type { OrderDetail } from "@/lib/shop/types";

export const metadata: Metadata = {
  title: "Order Details",
};

async function OrderDetailContent({ paramsPromise }: { paramsPromise: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = await paramsPromise;
  const { customerToken } = await readShopCookies();
  if (!customerToken) {
    redirect(`/account/login?redirect=/account/orders/${encodeURIComponent(orderNumber)}`);
  }

  const [status, res] = await Promise.all([
    getShopStatus(),
    callShopBackend<OrderDetail>(`/api/v1/shop/account/orders/${encodeURIComponent(orderNumber)}`, {
      customerToken,
    }),
  ]);

  if (!res.ok) {
    notFound();
  }

  return <OrderDetailView order={res.data} currencySymbol={status.currency_symbol || "৳"} />;
}

export default function AccountOrderDetailPage({ params }: { params: Promise<{ orderNumber: string }> }) {
  return (
    <div className="container-page py-12">
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading order…</p>}>
        <OrderDetailContent paramsPromise={params} />
      </Suspense>
    </div>
  );
}
