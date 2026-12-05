import "server-only";
import { NextResponse } from "next/server";
import { getClientIp } from "@/lib/rate-limit";
import { type BackendCallOptions, type BackendResult, callShopBackend } from "@/lib/shop/backend-client";
import { readShopCookies } from "@/lib/shop/cookies";

export function bffJson(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function forwardToShopBackend<T>(
  request: Request,
  path: string,
  options: Omit<BackendCallOptions, "customerToken" | "cartToken" | "clientIp" | "clientUserAgent"> = {},
): Promise<{ result: BackendResult<T>; customerToken?: string; cartToken?: string }> {
  const { customerToken, cartToken } = await readShopCookies();
  const ip = getClientIp(request.headers);

  const result = await callShopBackend<T>(path, {
    ...options,
    customerToken,
    cartToken,
    clientIp: ip === "unknown" ? undefined : ip,
    clientUserAgent: request.headers.get("user-agent")?.slice(0, 250) ?? undefined,
  });

  return { result, customerToken, cartToken };
}

export function relayBackendResult<T>(result: BackendResult<T>): NextResponse {
  if (result.ok) {
    return bffJson({ ok: true, data: result.data, meta: result.meta }, result.status);
  }

  return bffJson({ ok: false, error: result.message, fieldErrors: result.errors }, result.status);
}
