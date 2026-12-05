import { forwardToShopBackend, relayBackendResult } from "@/lib/shop/bff";
import type { CustomerUser } from "@/lib/shop/types";

export async function GET(request: Request) {
  const { result } = await forwardToShopBackend<CustomerUser>(request, "/api/v1/shop/auth/me");
  return relayBackendResult(result);
}
