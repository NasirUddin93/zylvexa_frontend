import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/shop/LoginForm";

export const metadata: Metadata = {
  title: "Customer Sign In",
  description: "Sign in to complete your hardware order and track deliveries.",
};

async function LoginContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParamsPromise;
  const redirectTo = typeof sp.redirect === "string" ? sp.redirect : "/account";
  return <LoginForm redirectTo={redirectTo} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="container-page py-16">
      <Suspense fallback={<div className="mx-auto max-w-md text-sm text-muted-foreground">Loading…</div>}>
        <LoginContent searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}
