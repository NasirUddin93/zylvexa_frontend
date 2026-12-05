import { describe, expect, it } from "vitest";
import { checkoutSchema, formatMoney, loginSchema, registerSchema, shopImageUrl } from "@/lib/schemas/shop";

describe("shop schemas and helpers", () => {
  it("formats currency amounts consistently", () => {
    expect(formatMoney(18000)).toBe("৳18,000.00");
    expect(formatMoney("4500.5")).toBe("৳4,500.50");
    expect(formatMoney("invalid", "$")).toBe("$0.00");
  });

  it("builds safe BFF media URLs", () => {
    expect(shopImageUrl("products/zebra.png")).toBe("/api/shop/media/products/zebra.png");
    expect(shopImageUrl("/products/zebra.png")).toBe("/api/shop/media/products/zebra.png");
    expect(shopImageUrl(null)).toBeNull();
  });

  it("validates customer registration with matching passwords and phone", () => {
    const valid = registerSchema.safeParse({
      name: "Karim Uddin",
      email: "karim@example.com",
      phone: "+8801711000000",
      password: "Password123",
      password_confirmation: "Password123",
    });
    expect(valid.success).toBe(true);

    const mismatch = registerSchema.safeParse({
      name: "Karim Uddin",
      email: "karim@example.com",
      phone: "+8801711000000",
      password: "Password123",
      password_confirmation: "Different123",
    });
    expect(mismatch.success).toBe(false);
  });

  it("validates login and checkout payloads", () => {
    expect(loginSchema.safeParse({ login: "+8801711000000", password: "secret" }).success).toBe(true);
    expect(
      checkoutSchema.safeParse({
        customer_name: "Karim",
        customer_email: "karim@example.com",
        customer_phone: "+8801711000000",
        delivery_address: "House 10, Uttara",
        city: "Dhaka",
        district: "Dhaka",
        shipping_zone_id: 1,
        payment_method_id: 1,
        idempotency_key: "12345678-abcd",
      }).success,
    ).toBe(true);
  });
});
