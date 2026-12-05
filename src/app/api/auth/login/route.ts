import { createRateLimiter, getClientIp } from "@/lib/rate-limit";
import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";
import { CART_TOKEN_COOKIE, CUSTOMER_TOKEN_COOKIE, cookieOptions } from "@/lib/shop/cookies";
import type { CustomerUser } from "@/lib/shop/types";

const loginLimiter = createRateLimiter({ limit: 15, windowMs: 10 * 60 * 1000 });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }

  const rate = loginLimiter.check(getClientIp(request.headers));
  if (!rate.success) {
    return bffJson({ ok: false, error: "Too many login attempts. Please try again later." }, 429);
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return bffJson({ ok: false, error: "Invalid JSON" }, 400);
  }

  const { result } = await forwardToShopBackend<{ token: string; user: CustomerUser }>(
    request,
    "/api/v1/shop/auth/login",
    { method: "POST", body },
  );

  if (!result.ok) {
    return relayBackendResult(result);
  }

  const response = bffJson({ ok: true, data: { user: result.data.user } }, 200);
  response.cookies.set(CUSTOMER_TOKEN_COOKIE, result.data.token, cookieOptions());
  response.cookies.delete(CART_TOKEN_COOKIE);
  return response;
}
