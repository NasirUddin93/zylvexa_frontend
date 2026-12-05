import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";

export async function POST(request: Request, context: { params: Promise<{ orderNumber: string }> }) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }
  const { orderNumber } = await context.params;
  const body = await request.json().catch(() => ({}));
  const { result } = await forwardToShopBackend(
    request,
    `/api/v1/shop/account/orders/${encodeURIComponent(orderNumber)}/cancel`,
    { method: "POST", body },
  );
  return relayBackendResult(result);
}
