import crypto from "node:crypto";
import { callShopBackend } from "@/lib/shop/backend-client";
import { bffJson, forwardToShopBackend, isSameOrigin, relayBackendResult } from "@/lib/shop/bff";
import { CART_TOKEN_COOKIE, cookieOptions, readShopCookies } from "@/lib/shop/cookies";
import { getClientIp } from "@/lib/rate-limit";
import type { CartSummary } from "@/lib/shop/types";

export async function GET(request: Request) {
  const { result } = await forwardToShopBackend<CartSummary>(request, "/api/v1/shop/cart");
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

  const { customerToken, cartToken: existingCartToken } = await readShopCookies();
  // Always send a cart token: the login cookie may be expired or revoked, and the backend then
  // falls back to the guest cart. For a valid login it uses the customer's cart and ignores this.
  const cartToken = existingCartToken ?? crypto.randomUUID();
  const ip = getClientIp(request.headers);

  const result = await callShopBackend<CartSummary>("/api/v1/shop/cart/items", {
    method: "POST",
    body,
    customerToken,
    cartToken,
    clientIp: ip === "unknown" ? undefined : ip,
  });

  const response = relayBackendResult(result);
  if (result.ok && cartToken !== existingCartToken) {
    response.cookies.set(CART_TOKEN_COOKIE, cartToken, cookieOptions());
  }

  return response;
}
