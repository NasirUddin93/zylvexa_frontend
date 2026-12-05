import { connection } from "next/server";
import { getShopStatus } from "@/lib/shop/backend-client";
import { bffJson } from "@/lib/shop/bff";

export async function GET() {
  await connection();
  const status = await getShopStatus();
  return bffJson({ ok: true, data: status });
}
