import "server-only";
import { cache } from "react";
import type {
  CartSummary,
  ShopBrand,
  ShopCategory,
  ShopProductDetail,
  ShopProductSummary,
  ShopStatus,
} from "@/lib/shop/types";

const DEFAULT_STATUS: ShopStatus = {
  enabled: false,
  store_name: "Zylvexa Shop",
  currency_code: "BDT",
  currency_symbol: "৳",
  free_shipping_threshold: null,
};

export type BackendCallOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  customerToken?: string;
  cartToken?: string;
  clientIp?: string;
  clientUserAgent?: string;
  timeoutMs?: number;
};

export type BackendResult<T> =
  | { ok: true; status: number; data: T; meta?: Record<string, unknown> }
  | { ok: false; status: number; message: string; errors?: Record<string, string[]> };

export async function callShopBackend<T>(path: string, options: BackendCallOptions = {}): Promise<BackendResult<T>> {
  const baseUrl = process.env.BACKEND_API_URL;
  const apiKey = process.env.BACKEND_API_KEY;

  if (!baseUrl || !apiKey) {
    return { ok: false, status: 503, message: "Shop backend is not configured." };
  }

  const headers: Record<string, string> = {
    Accept: "application/json",
    Authorization: `Bearer ${apiKey}`,
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (options.customerToken) {
    headers["X-Customer-Token"] = options.customerToken;
  }
  if (options.cartToken) {
    headers["X-Cart-Token"] = options.cartToken;
  }
  if (options.clientIp) {
    headers["X-Client-Ip"] = options.clientIp;
  }
  if (options.clientUserAgent) {
    headers["X-Client-User-Agent"] = options.clientUserAgent;
  }

  let response: Response;
  try {
    response = await fetch(new URL(path, baseUrl), {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(options.timeoutMs ?? 8000),
    });
  } catch {
    return { ok: false, status: 502, message: "Unable to reach shop backend." };
  }

  const json = (await response.json().catch(() => null)) as {
    data?: T;
    meta?: Record<string, unknown>;
    message?: string;
    errors?: Record<string, string[]>;
  } | null;

  if (response.ok) {
    return {
      ok: true,
      status: response.status,
      data: (json?.data ?? json) as T,
      meta: json?.meta,
    };
  }

  return {
    ok: false,
    status: response.status,
    message: json?.message ?? "Request failed.",
    errors: json?.errors,
  };
}

export const getShopStatus = cache(async (): Promise<ShopStatus> => {
  const res = await callShopBackend<ShopStatus>("/api/v1/shop/status", { timeoutMs: 8000 });
  return res.ok ? res.data : DEFAULT_STATUS;
});

export async function fetchCategories(): Promise<ShopCategory[]> {
  const res = await callShopBackend<ShopCategory[]>("/api/v1/shop/categories");
  return res.ok ? res.data : [];
}

export async function fetchBrands(): Promise<ShopBrand[]> {
  const res = await callShopBackend<ShopBrand[]>("/api/v1/shop/brands");
  return res.ok ? res.data : [];
}

export async function fetchProducts(params: Record<string, string | undefined>): Promise<{
  items: ShopProductSummary[];
  meta: { current_page: number; last_page: number; per_page: number; total: number };
}> {
  const search = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v) search.set(k, v);
  }
  const qs = search.toString();
  const res = await callShopBackend<ShopProductSummary[]>(`/api/v1/shop/products${qs ? `?${qs}` : ""}`);
  if (!res.ok) {
    return { items: [], meta: { current_page: 1, last_page: 1, per_page: 12, total: 0 } };
  }
  const meta = (res.meta ?? {}) as { current_page?: number; last_page?: number; per_page?: number; total?: number };
  return {
    items: res.data,
    meta: {
      current_page: meta.current_page ?? 1,
      last_page: meta.last_page ?? 1,
      per_page: meta.per_page ?? 12,
      total: meta.total ?? res.data.length,
    },
  };
}

export async function fetchProductBySlug(slug: string): Promise<ShopProductDetail | null> {
  const res = await callShopBackend<ShopProductDetail>(`/api/v1/shop/products/${encodeURIComponent(slug)}`);
  return res.ok ? res.data : null;
}

export async function fetchCart(customerToken?: string, cartToken?: string): Promise<CartSummary> {
  const res = await callShopBackend<CartSummary>("/api/v1/shop/cart", { customerToken, cartToken });
  if (res.ok) return res.data;
  return {
    items: [],
    total_quantity: 0,
    regular_subtotal: "0.00",
    discount_total: "0.00",
    subtotal: "0.00",
    payable_total: "0.00",
    has_stock_issues: false,
  };
}
