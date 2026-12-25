"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { checkoutSchema, formatMoney } from "@/lib/schemas/shop";
import type { CheckoutOptions, CustomerAddress, CustomerUser, OrderDetail } from "@/lib/shop/types";

type CheckoutValues = z.infer<typeof checkoutSchema>;

function createIdempotencyKey(): string {
  // randomUUID only exists in secure contexts (HTTPS / localhost).
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `zx-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

export function CheckoutView({ customer }: { customer: CustomerUser }) {
  const router = useRouter();
  const [options, setOptions] = useState<CheckoutOptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [shippingAmount, setShippingAmount] = useState("0.00");
  const [totalAmount, setTotalAmount] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customer_name: customer.name,
      customer_email: customer.email,
      customer_phone: customer.phone ?? "",
      delivery_address: "",
      city: "Dhaka",
      district: "Dhaka",
      shipping_zone_id: 0,
      payment_method_id: 0,
      order_notes: "",
      transaction_reference: "",
      idempotency_key: "",
    },
  });

  const selectedZoneId = useWatch({ control: form.control, name: "shipping_zone_id" });
  const selectedPaymentId = useWatch({ control: form.control, name: "payment_method_id" });

  const loadOptions = useCallback(async () => {
    try {
      const res = await fetch("/api/checkout/options", { cache: "no-store" });
      if (!res.ok) return;
      const json = (await res.json()) as { data?: CheckoutOptions };
      if (!json.data) return;
      const data = json.data;
      setOptions(data);

      const defaultAddr = data.addresses[0];
      if (defaultAddr) {
        form.setValue("customer_name", defaultAddr.recipient_name);
        form.setValue("customer_phone", defaultAddr.phone);
        form.setValue("delivery_address", defaultAddr.address_line);
        form.setValue("city", defaultAddr.city);
        form.setValue("district", defaultAddr.district);
      }
      const firstZone = defaultAddr?.shipping_zone_id ?? data.shipping_zones[0]?.id ?? 0;
      if (firstZone) form.setValue("shipping_zone_id", firstZone);
      const firstMethod = data.payment_methods[0]?.id ?? 0;
      if (firstMethod) form.setValue("payment_method_id", firstMethod);
    } finally {
      setLoading(false);
    }
  }, [form]);

  // Next.js keeps this page's state when the customer navigates away, and re-runs effects when
  // they return. Each visit needs its own key, otherwise the backend treats the next order as a
  // repeat of the previous one. Retries within the same visit still share a key.
  useEffect(() => {
    form.setValue("idempotency_key", createIdempotencyKey());
    void loadOptions();
  }, [form, loadOptions]);

  useEffect(() => {
    if (!selectedZoneId) return;
    let active = true;
    async function refreshPreview() {
      const res = await fetch("/api/checkout/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shipping_zone_id: selectedZoneId }),
      });
      if (!res.ok || !active) return;
      const json = (await res.json()) as { data?: { shipping_amount?: string; total_amount?: string } };
      if (json.data?.shipping_amount) setShippingAmount(json.data.shipping_amount);
      if (json.data?.total_amount) setTotalAmount(json.data.total_amount);
    }
    void refreshPreview();
    return () => {
      active = false;
    };
  }, [selectedZoneId]);

  function applySavedAddress(addr: CustomerAddress) {
    form.setValue("customer_name", addr.recipient_name);
    form.setValue("customer_phone", addr.phone);
    form.setValue("delivery_address", addr.address_line);
    form.setValue("city", addr.city);
    form.setValue("district", addr.district);
    if (addr.shipping_zone_id) {
      form.setValue("shipping_zone_id", addr.shipping_zone_id);
    }
  }

  async function onSubmit(values: CheckoutValues) {
    setServerError(null);
    const res = await fetch("/api/checkout/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const json = (await res.json().catch(() => null)) as {
      ok?: boolean;
      data?: OrderDetail;
      error?: string;
      fieldErrors?: Record<string, string[]>;
    } | null;

    if (!res.ok || !json?.ok || !json.data) {
      if (json?.fieldErrors) {
        for (const [k, msgs] of Object.entries(json.fieldErrors)) {
          if (k in values) {
            form.setError(k as keyof CheckoutValues, { message: msgs[0] });
          }
        }
      }
      setServerError(json?.error ?? "Unable to confirm order.");
      return;
    }

    // These belong to the order just placed; don't carry them into the next one.
    form.setValue("order_notes", "");
    form.setValue("transaction_reference", "");
    window.dispatchEvent(new Event("zylvexa:cart-updated"));
    router.push(`/checkout/success/${encodeURIComponent(json.data.order_number)}`);
  }

  if (loading) {
    return <p className="py-12 text-center text-sm text-muted-foreground">Loading checkout…</p>;
  }

  if (!options || options.cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-border bg-light/40 p-12 text-center">
        <h2 className="text-xl font-semibold text-navy">Your cart is empty</h2>
        <p className="mt-2 text-sm text-muted-foreground">Add products to your cart before checking out.</p>
        <Button asChild className="mt-6">
          <Link href="/shop">Return to Shop</Link>
        </Button>
      </div>
    );
  }

  const symbol = options.currency_symbol || "৳";
  const hasShippingZones = options.shipping_zones.length > 0;
  const hasPaymentMethods = options.payment_methods.length > 0;
  const canOrder = hasShippingZones && hasPaymentMethods;
  const activePaymentMethod = options.payment_methods.find((m) => m.id === selectedPaymentId);

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div className="space-y-6">
        {serverError ? (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {serverError}
          </div>
        ) : null}

        {options.addresses.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Saved Addresses</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {options.addresses.map((addr) => (
                <Button key={addr.id} type="button" variant="outline" size="sm" onClick={() => applySavedAddress(addr)}>
                  {addr.label}: {addr.city}
                </Button>
              ))}
            </CardContent>
          </Card>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle>Delivery Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="customer_name">Full Name</Label>
              <Input id="customer_name" {...form.register("customer_name")} />
              {form.formState.errors.customer_name ? (
                <p className="text-xs text-destructive">{form.formState.errors.customer_name.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="customer_email">Email Address</Label>
              <Input id="customer_email" type="email" {...form.register("customer_email")} />
              {form.formState.errors.customer_email ? (
                <p className="text-xs text-destructive">{form.formState.errors.customer_email.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="customer_phone">Phone Number</Label>
              <Input id="customer_phone" type="tel" {...form.register("customer_phone")} />
              {form.formState.errors.customer_phone ? (
                <p className="text-xs text-destructive">{form.formState.errors.customer_phone.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="delivery_address">Street Address</Label>
              <Textarea id="delivery_address" rows={2} {...form.register("delivery_address")} />
              {form.formState.errors.delivery_address ? (
                <p className="text-xs text-destructive">{form.formState.errors.delivery_address.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="city">City / Area</Label>
              <Input id="city" {...form.register("city")} />
              {form.formState.errors.city ? (
                <p className="text-xs text-destructive">{form.formState.errors.city.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="district">District</Label>
              <Input id="district" {...form.register("district")} />
              {form.formState.errors.district ? (
                <p className="text-xs text-destructive">{form.formState.errors.district.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="order_notes">Order Notes (optional)</Label>
              <Textarea id="order_notes" rows={2} {...form.register("order_notes")} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Delivery Zone</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {options.shipping_zones.map((zone) => (
              <label
                key={zone.id}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-border p-3.5 hover:bg-light/50"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    value={zone.id}
                    checked={selectedZoneId === zone.id}
                    onChange={() => form.setValue("shipping_zone_id", zone.id, { shouldValidate: true })}
                  />
                  <div>
                    <div className="text-sm font-semibold text-navy">{zone.name}</div>
                    {zone.estimated_days ? (
                      <div className="text-xs text-muted-foreground">{zone.estimated_days}</div>
                    ) : null}
                  </div>
                </div>
                <span className="text-sm font-semibold text-navy">{formatMoney(zone.charge, symbol)}</span>
              </label>
            ))}
            {!hasShippingZones ? (
              <p className="text-sm text-destructive">No delivery zones are available right now.</p>
            ) : null}
            {form.formState.errors.shipping_zone_id ? (
              <p className="text-xs text-destructive">{form.formState.errors.shipping_zone_id.message}</p>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {options.payment_methods.map((method) => (
              <label
                key={method.id}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3.5 hover:bg-light/50"
              >
                <input
                  type="radio"
                  className="mt-1"
                  value={method.id}
                  checked={selectedPaymentId === method.id}
                  onChange={() => form.setValue("payment_method_id", method.id, { shouldValidate: true })}
                />
                <div className="space-y-1">
                  <div className="text-sm font-semibold text-navy">{method.name}</div>
                  {method.description ? <p className="text-xs text-muted-foreground">{method.description}</p> : null}
                </div>
              </label>
            ))}
            {!hasPaymentMethods ? (
              <p className="text-sm text-destructive">No payment methods are available right now.</p>
            ) : null}
            {form.formState.errors.payment_method_id ? (
              <p className="text-xs text-destructive">{form.formState.errors.payment_method_id.message}</p>
            ) : null}

            {activePaymentMethod?.instructions ? (
              <div className="rounded-xl border border-brand/20 bg-accent/50 p-4 text-sm text-navy">
                <p className="font-semibold">Payment Instructions</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{activePaymentMethod.instructions}</p>
                {activePaymentMethod.requires_verification ? (
                  <div className="mt-3 space-y-1.5">
                    <Label htmlFor="transaction_reference">Transaction / Reference ID (optional)</Label>
                    <Input
                      id="transaction_reference"
                      placeholder="Enter bank transfer or MFS reference"
                      className="bg-white"
                      {...form.register("transaction_reference")}
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Review & Confirm</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="space-y-2.5 border-b border-border pb-4">
            {options.cart.items.map((item) => (
              <div key={item.id} className="flex justify-between gap-3">
                <span className="text-navy">
                  {item.name} <span className="text-muted-foreground">× {item.quantity}</span>
                </span>
                <span className="shrink-0 font-medium text-navy">{formatMoney(item.line_total, symbol)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium text-navy">{formatMoney(options.cart.subtotal, symbol)}</span>
            </div>
            {Number.parseFloat(options.cart.discount_total) > 0 ? (
              <div className="flex justify-between text-emerald-700">
                <span>Product Discounts</span>
                <span>-{formatMoney(options.cart.discount_total, symbol)}</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery Charge</span>
              <span className="font-medium text-navy">{formatMoney(shippingAmount, symbol)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-navy">
              <span>Final Payable</span>
              <span>{formatMoney(totalAmount || options.cart.subtotal, symbol)}</span>
            </div>
          </div>

          {!canOrder ? (
            <p role="alert" className="text-sm text-destructive">
              Online ordering is temporarily unavailable. Please{" "}
              <Link href="/contact" className="font-semibold underline">
                contact us
              </Link>{" "}
              to place your order.
            </p>
          ) : null}
          <Button
            type="submit"
            size="lg"
            disabled={!canOrder || options.cart.has_stock_issues || form.formState.isSubmitting}
            className="w-full"
          >
            <ShieldCheck className="size-4" aria-hidden="true" />
            {form.formState.isSubmitting ? "Placing Order…" : "Confirm Order"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            All prices and stock are verified on our server before your order is recorded.
          </p>
        </CardContent>
      </Card>
    </form>
  );
}
