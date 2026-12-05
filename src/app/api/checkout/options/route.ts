import { forwardToShopBackend, relayBackendResult } from "@/lib/shop/bff";
import type { CheckoutOptions } from "@/lib/shop/types";

export async function GET(request: Request) {
  const { result } = await forwardToShopBackend<CheckoutOptions>(request, "/api/v1/shop/checkout/options");
  return relayBackendResult(result);
}
