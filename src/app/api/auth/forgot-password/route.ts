import { createRateLimiter, getClientIp } from "@/lib/rate-limit";
import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";

const resetLimiter = createRateLimiter({ limit: 8, windowMs: 10 * 60 * 1000 });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }
  const rate = resetLimiter.check(getClientIp(request.headers));
  if (!rate.success) {
    return bffJson({ ok: false, error: "Too many requests. Please try again later." }, 429);
  }
  const body = await request.json().catch(() => null);
  if (!body) {
    return bffJson({ ok: false, error: "Invalid JSON" }, 400);
  }
  const { result } = await forwardToShopBackend(request, "/api/v1/shop/auth/forgot-password", {
    method: "POST",
    body,
  });
  return relayBackendResult(result);
}
