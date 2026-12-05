import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { CheckoutView } from "@/components/shop/CheckoutView";
import { callShopBackend } from "@/lib/shop/backend-client";
import { readShopCookies } from "@/lib/shop/cookies";
import type { CustomerUser } from "@/lib/shop/types";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Enter delivery details, select payment method, and confirm your Zylvexa Shop order.",
};

async function CheckoutGate() {
  const { customerToken } = await readShopCookies();
  if (!customerToken) {
    redirect("/account/login?redirect=/checkout");
  }

  const me = await callShopBackend<CustomerUser>("/api/v1/shop/auth/me", { customerToken });
  if (!me.ok) {
    redirect("/account/login?redirect=/checkout");
  }

  return <CheckoutView customer={me.data} />;
}

export default function CheckoutPage() {
  return (
    <>
      <PageHero
        eyebrow="Secure Checkout"
        title="Complete Your Order"
        description="Provide your delivery address and select a payment option."
      />
      <div className="container-page py-12">
        <Suspense fallback={<p className="text-sm text-muted-foreground">Checking your session…</p>}>
          <CheckoutGate />
        </Suspense>
      </div>
    </>
  );
}
