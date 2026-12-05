import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterForm } from "@/components/shop/RegisterForm";

export const metadata: Metadata = {
  title: "Create Customer Account",
  description: "Register for a Zylvexa Shop customer account to place orders and track shipments.",
};

async function RegisterContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParamsPromise;
  const redirectTo = typeof sp.redirect === "string" ? sp.redirect : "/account";
  return <RegisterForm redirectTo={redirectTo} />;
}

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="container-page py-16">
      <Suspense fallback={<div className="mx-auto max-w-md text-sm text-muted-foreground">Loading…</div>}>
        <RegisterContent searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}
