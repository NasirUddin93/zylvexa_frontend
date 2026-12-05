import "server-only";
import { cookies } from "next/headers";

export const CUSTOMER_TOKEN_COOKIE = "zylvexa_customer_token";
export const CART_TOKEN_COOKIE = "zylvexa_cart_token";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  };
}

export async function readShopCookies(): Promise<{
  customerToken: string | undefined;
  cartToken: string | undefined;
}> {
  const store = await cookies();
  return {
    customerToken: store.get(CUSTOMER_TOKEN_COOKIE)?.value,
    cartToken: store.get(CART_TOKEN_COOKIE)?.value,
  };
}
