import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";
import type { CartSummary } from "@/lib/shop/types";

export async function PATCH(request: Request, context: { params: Promise<{ productId: string }> }) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }

  const { productId } = await context.params;
  const body = await request.json().catch(() => null);
  if (!body) {
    return bffJson({ ok: false, error: "Invalid JSON" }, 400);
  }

  const { result } = await forwardToShopBackend<CartSummary>(request, `/api/v1/shop/cart/items/${productId}`, {
    method: "PATCH",
    body,
  });
  return relayBackendResult(result);
}

export async function DELETE(request: Request, context: { params: Promise<{ productId: string }> }) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }

  const { productId } = await context.params;
  const { result } = await forwardToShopBackend<CartSummary>(request, `/api/v1/shop/cart/items/${productId}`, {
    method: "DELETE",
  });
  return relayBackendResult(result);
}
