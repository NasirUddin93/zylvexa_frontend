import { connection } from "next/server";
import { getShopStatus } from "@/lib/shop/backend-client";
import { ShopHeaderActions } from "@/components/shop/ShopHeaderActions";

export async function ShopHeaderSlot() {
  await connection();
  const status = await getShopStatus();
  if (!status.enabled) return null;
  return <ShopHeaderActions />;
}
