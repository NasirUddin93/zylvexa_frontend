import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { forwardInquiry } from "@/lib/backend";

const inquiry = {
  type: "contact" as const,
  name: "Jane Doe",
  email: "jane@example.com",
  subject: "Hello",
  message: "I would like to know more.",
  consent: true as const,
};

describe("forwardInquiry", () => {
  beforeEach(() => {
    vi.stubEnv("BACKEND_API_URL", "http://127.0.0.1:8100");
    vi.stubEnv("BACKEND_API_KEY", "secret-key");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("posts to the Laravel API with the bearer key and returns the reference", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ data: { reference: "ZX-ABC123" } }), { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(forwardInquiry(inquiry)).resolves.toEqual({ ok: true, reference: "ZX-ABC123" });

    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe("http://127.0.0.1:8100/api/v1/inquiries");
    expect(init.method).toBe("POST");
    expect(init.headers.Authorization).toBe("Bearer secret-key");
    expect(JSON.parse(init.body)).toEqual(inquiry);
  });

  it("returns Laravel validation errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ errors: { email: ["Invalid"] } }), { status: 422 })),
    );
    await expect(forwardInquiry(inquiry)).resolves.toEqual({
      ok: false,
      reason: "invalid",
      fieldErrors: { email: ["Invalid"] },
    });
  });

  it("reports an invalid key as rejected and other failures as unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 401 })));
    await expect(forwardInquiry(inquiry)).resolves.toMatchObject({ ok: false, reason: "rejected" });

    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")));
    await expect(forwardInquiry(inquiry)).resolves.toMatchObject({ ok: false, reason: "unavailable" });
  });

  it("fails safely in production when the backend is not configured", async () => {
    vi.stubEnv("BACKEND_API_URL", "");
    vi.stubEnv("NODE_ENV", "production");
    await expect(forwardInquiry(inquiry)).resolves.toEqual({ ok: false, reason: "not_configured" });
  });
});
