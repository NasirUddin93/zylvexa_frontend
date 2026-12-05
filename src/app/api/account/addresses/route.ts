import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";
import type { CustomerAddress } from "@/lib/shop/types";

export async function GET(request: Request) {
  const { result } = await forwardToShopBackend<CustomerAddress[]>(request, "/api/v1/shop/account/addresses");
  return relayBackendResult(result);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }
  const body = await request.json().catch(() => null);
  if (!body) {
    return bffJson({ ok: false, error: "Invalid JSON" }, 400);
  }
  const { result } = await forwardToShopBackend<CustomerAddress>(request, "/api/v1/shop/account/addresses", {
    method: "POST",
    body,
  });
  return relayBackendResult(result);
}
