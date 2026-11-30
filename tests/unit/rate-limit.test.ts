import { describe, expect, it } from "vitest";
import { createRateLimiter, getClientIp } from "@/lib/rate-limit";

describe("createRateLimiter", () => {
  it("allows up to the limit within the window, then blocks", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(limiter.check("ip", 0).success).toBe(true);
    expect(limiter.check("ip", 100).success).toBe(true);
    const blocked = limiter.check("ip", 200);
    expect(blocked.success).toBe(false);
    expect(blocked.retryAfter).toBe(1);
  });

  it("allows requests again after the window passes", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(limiter.check("ip", 0).success).toBe(true);
    expect(limiter.check("ip", 500).success).toBe(false);
    expect(limiter.check("ip", 1001).success).toBe(true);
  });

  it("tracks keys independently", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(limiter.check("a", 0).success).toBe(true);
    expect(limiter.check("b", 0).success).toBe(true);
  });
});

describe("getClientIp", () => {
  it("prefers cf-connecting-ip, then x-real-ip, then x-forwarded-for", () => {
    expect(getClientIp(new Headers({ "cf-connecting-ip": "1.1.1.1", "x-real-ip": "2.2.2.2" }))).toBe("1.1.1.1");
    expect(getClientIp(new Headers({ "x-real-ip": "2.2.2.2" }))).toBe("2.2.2.2");
    expect(getClientIp(new Headers({ "x-forwarded-for": "3.3.3.3, 10.0.0.1" }))).toBe("3.3.3.3");
    expect(getClientIp(new Headers())).toBe("unknown");
  });
});
