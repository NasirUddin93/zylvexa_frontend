import { forwardToShopBackend, relayBackendResult } from "@/lib/shop/bff";
import type { OrderSummary } from "@/lib/shop/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") ?? "1";
  const { result } = await forwardToShopBackend<OrderSummary[]>(
    request,
    `/api/v1/shop/account/orders?page=${encodeURIComponent(page)}`,
  );
  return relayBackendResult(result);
}
