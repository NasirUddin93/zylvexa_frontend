import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }
  const body = await request.json().catch(() => null);
  if (!body) {
    return bffJson({ ok: false, error: "Invalid JSON" }, 400);
  }
  const { result } = await forwardToShopBackend(request, "/api/v1/shop/account/profile", {
    method: "PATCH",
    body,
  });
  return relayBackendResult(result);
}
