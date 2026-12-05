import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { getShopStatus } from "@/lib/shop/backend-client";

async function ShopModuleGate({ children }: { children: ReactNode }) {
  await connection();
  const status = await getShopStatus();
  if (!status.enabled) {
    notFound();
  }
  return <>{children}</>;
}

export default function ShopGroupLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={<div className="container-page py-20 text-center text-sm text-muted-foreground">Loading shop…</div>}
    >
      <ShopModuleGate>{children}</ShopModuleGate>
    </Suspense>
  );
}
