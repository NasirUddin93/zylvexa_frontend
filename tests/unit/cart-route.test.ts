import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/cart/route";
import { callShopBackend } from "@/lib/shop/backend-client";

const cookieJar = vi.hoisted(() => new Map<string, string>());

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => (cookieJar.has(name) ? { name, value: cookieJar.get(name) } : undefined),
  }),
}));

vi.mock("@/lib/shop/backend-client", () => ({ callShopBackend: vi.fn() }));

const backend = vi.mocked(callShopBackend);

function addToCart() {
  return POST(
    new Request("http://localhost/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_id: 1, quantity: 1 }),
    }),
  );
}

describe("POST /api/cart", () => {
  beforeEach(() => {
    cookieJar.clear();
    backend.mockReset();
    backend.mockResolvedValue({ ok: true, status: 200, data: { items: [] } });
  });

  it("creates and stores a cart token for a new guest", async () => {
    const response = await addToCart();

    const sent = backend.mock.calls[0][1]?.cartToken;
    expect(sent).toBeTruthy();
    expect(response.headers.get("set-cookie")).toContain(`zylvexa_cart_token=${sent}`);
  });

  it("still sends and stores a cart token when a login cookie is present, as it may be expired", async () => {
    cookieJar.set("zylvexa_customer_token", "expired");

    const response = await addToCart();

    const options = backend.mock.calls[0][1];
    expect(options?.customerToken).toBe("expired");
    expect(options?.cartToken).toBeTruthy();
    expect(response.headers.get("set-cookie")).toContain(`zylvexa_cart_token=${options?.cartToken}`);
  });

  it("reuses an existing cart token", async () => {
    cookieJar.set("zylvexa_cart_token", "existing");

    const response = await addToCart();

    expect(backend.mock.calls[0][1]?.cartToken).toBe("existing");
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it("does not store a cart token when the backend rejects the item", async () => {
    backend.mockResolvedValue({ ok: false, status: 422, message: "Out of stock." });

    const response = await addToCart();

    expect(response.status).toBe(422);
    expect(response.headers.get("set-cookie")).toBeNull();
  });
});
