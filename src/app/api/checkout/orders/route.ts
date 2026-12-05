import { createRateLimiter, getClientIp } from "@/lib/rate-limit";
import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";
import type { OrderDetail } from "@/lib/shop/types";

const orderLimiter = createRateLimiter({ limit: 10, windowMs: 10 * 60 * 1000 });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }
  const rate = orderLimiter.check(getClientIp(request.headers));
  if (!rate.success) {
    return bffJson({ ok: false, error: "Too many checkout requests. Please wait a moment." }, 429);
  }
  const body = await request.json().catch(() => null);
  if (!body) {
    return bffJson({ ok: false, error: "Invalid JSON" }, 400);
  }
  const { result } = await forwardToShopBackend<OrderDetail>(request, "/api/v1/shop/checkout/orders", {
    method: "POST",
    body,
  });
  return relayBackendResult(result);
}
