import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { AccountDashboardView } from "@/components/shop/AccountDashboardView";
import { callShopBackend, getShopStatus } from "@/lib/shop/backend-client";
import { readShopCookies } from "@/lib/shop/cookies";
import type { CustomerUser } from "@/lib/shop/types";

export const metadata: Metadata = {
  title: "My Account",
  description: "Track your Zylvexa hardware orders, profile details, and saved delivery addresses.",
};

async function AccountGate() {
  const { customerToken } = await readShopCookies();
  if (!customerToken) {
    redirect("/account/login?redirect=/account");
  }

  const [status, me] = await Promise.all([
    getShopStatus(),
    callShopBackend<CustomerUser>("/api/v1/shop/auth/me", { customerToken }),
  ]);

  if (!me.ok) {
    redirect("/account/login?redirect=/account");
  }

  return <AccountDashboardView initialUser={me.data} currencySymbol={status.currency_symbol || "৳"} />;
}

export default function AccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Customer Portal"
        title="My Account"
        description="View your order history, track deliveries, and manage your saved addresses."
      />
      <div className="container-page py-12">
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading account…</p>}>
          <AccountGate />
        </Suspense>
      </div>
    </>
  );
}
