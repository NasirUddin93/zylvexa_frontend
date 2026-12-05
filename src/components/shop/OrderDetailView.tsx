"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatMoney } from "@/lib/schemas/shop";
import type { OrderDetail } from "@/lib/shop/types";

export function OrderDetailView({
  order: initialOrder,
  currencySymbol = "৳",
}: {
  order: OrderDetail;
  currencySymbol?: string;
}) {
  const router = useRouter();
  const [order, setOrder] = useState(initialOrder);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleCancel(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/account/orders/${encodeURIComponent(order.order_number)}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: reason || "Customer requested cancellation." }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        data?: { cancelled?: boolean; status?: string; message?: string };
      } | null;
      if (res.ok && json?.data) {
        setMessage(json.data.message ?? "Updated.");
        if (json.data.cancelled) {
          setOrder((prev) => ({
            ...prev,
            status: "cancelled",
            status_label: "Cancelled",
            can_cancel: false,
            can_request_cancellation: false,
          }));
        }
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/account"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to My Account
        </Link>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Order {order.order_number}</h1>
          <p className="text-sm text-muted-foreground">
            Payment: {order.payment_method_name} · {order.payment_status_label}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{order.status_label}</Badge>
          <Badge variant="outline">{order.payment_status_label}</Badge>
        </div>
      </div>

      {message ? (
        <div className="rounded-xl border border-brand/30 bg-accent/50 px-4 py-3 text-sm text-navy">{message}</div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ordered Products</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border text-sm">
              {order.items.map((item) => (
                <div key={item.sku} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <Link href={`/shop/${item.product_slug}`} className="font-semibold text-navy hover:text-brand">
                      {item.product_name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      SKU: {item.sku} · Qty: {item.quantity} × {formatMoney(item.unit_price, currencySymbol)}
                    </p>
                  </div>
                  <span className="font-semibold text-navy">{formatMoney(item.line_total, currencySymbol)}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {order.status_history && order.status_history.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>Status Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {order.status_history.map((entry, i) => (
                  <div
                    key={`${entry.to_status}-${i}`}
                    className="flex items-start justify-between gap-4 border-l-2 border-brand pl-3"
                  >
                    <div>
                      <p className="font-semibold text-navy">{entry.to_status_label}</p>
                      {entry.note ? <p className="text-xs text-muted-foreground">{entry.note}</p> : null}
                    </div>
                    <span className="text-xs text-muted-foreground">{new Date(entry.created_at).toLocaleString()}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : null}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Delivery & Totals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-navy">{order.customer_name}</p>
                <p className="text-muted-foreground">{order.customer_phone}</p>
                <p className="text-muted-foreground">
                  {order.delivery_address}, {order.city}, {order.district}
                </p>
                <p className="text-xs text-muted-foreground">Zone: {order.shipping_zone_name}</p>
              </div>
              <div className="space-y-1.5 border-t border-border pt-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatMoney(order.subtotal_amount, currencySymbol)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span>{formatMoney(order.shipping_amount, currencySymbol)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 font-bold text-navy">
                  <span>Total</span>
                  <span>{formatMoney(order.total_amount, currencySymbol)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {order.can_cancel || order.can_request_cancellation ? (
            <Card>
              <CardHeader>
                <CardTitle>{order.can_cancel ? "Cancel Order" : "Request Cancellation"}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCancel} className="space-y-3">
                  <Input
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Reason for cancellation (optional)"
                  />
                  <Button type="submit" variant="destructive" size="sm" disabled={busy} className="w-full">
                    {busy ? "Submitting…" : order.can_cancel ? "Cancel Order" : "Request Cancellation"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}
