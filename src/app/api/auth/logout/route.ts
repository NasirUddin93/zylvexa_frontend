import { bffJson, forwardToShopBackend, isSameOrigin } from "@/lib/shop/bff";
import { CUSTOMER_TOKEN_COOKIE } from "@/lib/shop/cookies";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return bffJson({ ok: false, error: "Forbidden" }, 403);
  }

  await forwardToShopBackend(request, "/api/v1/shop/auth/logout", { method: "POST" });
  const response = bffJson({ ok: true, data: { logged_out: true } });
  response.cookies.delete(CUSTOMER_TOKEN_COOKIE);
  return response;
}
