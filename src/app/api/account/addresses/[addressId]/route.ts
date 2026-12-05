import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";

export async function PATCH(request: Request, context: { params: Promise<{ addressId: string }> }) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }
  const { addressId } = await context.params;
  const body = await request.json().catch(() => null);
  if (!body) {
    return bffJson({ ok: false, error: "Invalid JSON" }, 400);
  }
  const { result } = await forwardToShopBackend(
    request,
    `/api/v1/shop/account/addresses/${encodeURIComponent(addressId)}`,
    { method: "PATCH", body },
  );
  return relayBackendResult(result);
}

export async function DELETE(request: Request, context: { params: Promise<{ addressId: string }> }) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }
  const { addressId } = await context.params;
  const { result } = await forwardToShopBackend(
    request,
    `/api/v1/shop/account/addresses/${encodeURIComponent(addressId)}`,
    { method: "DELETE" },
  );
  return relayBackendResult(result);
}
