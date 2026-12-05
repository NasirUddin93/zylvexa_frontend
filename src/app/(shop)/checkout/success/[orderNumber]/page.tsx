import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/schemas/shop";
import { callShopBackend, getShopStatus } from "@/lib/shop/backend-client";
import { readShopCookies } from "@/lib/shop/cookies";
import type { OrderDetail } from "@/lib/shop/types";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your Zylvexa Shop order has been received.",
};

async function SuccessContent({ paramsPromise }: { paramsPromise: Promise<{ orderNumber: string }> }) {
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

  const order = res.data;
  const symbol = status.currency_symbol || "৳";

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader className="text-center">
        <CheckCircle2 className="mx-auto size-12 text-emerald-600" aria-hidden="true" />
        <CardTitle className="mt-3 text-2xl">Thank you! Your order has been received.</CardTitle>
        <p className="text-sm text-muted-foreground">
          Order Number: <strong className="text-navy">{order.order_number}</strong> · Status:{" "}
          <strong className="text-navy">{order.status_label}</strong>
        </p>
      </CardHeader>
      <CardContent className="space-y-6 text-sm">
        <div className="divide-y divide-border rounded-xl border border-border">
          {order.items.map((item) => (
            <div key={item.sku} className="flex justify-between px-4 py-3">
              <span>
                {item.product_name} × {item.quantity}
              </span>
              <span className="font-semibold text-navy">{formatMoney(item.line_total, symbol)}</span>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 rounded-xl bg-light p-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatMoney(order.subtotal_amount, symbol)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery ({order.shipping_zone_name})</span>
            <span>{formatMoney(order.shipping_amount, symbol)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2 font-bold text-navy">
            <span>Total Payable ({order.payment_method_name})</span>
            <span>{formatMoney(order.total_amount, symbol)}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href={`/account/orders/${encodeURIComponent(order.order_number)}`}>Track Order</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function OrderSuccessPage({ params }: { params: Promise<{ orderNumber: string }> }) {
  return (
    <div className="container-page py-16">
      <Suspense fallback={<p className="text-center text-sm text-muted-foreground">Loading confirmation…</p>}>
        <SuccessContent paramsPromise={params} />
      </Suspense>
    </div>
  );
}
