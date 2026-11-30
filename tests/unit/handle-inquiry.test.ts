import { beforeEach, describe, expect, it, vi } from "vitest";

const forwardInquiry = vi.fn();
vi.mock("@/lib/backend", () => ({ forwardInquiry: (...args: unknown[]) => forwardInquiry(...args) }));

const { POST } = await import("@/app/api/contact/route");
const { POST: POST_QUOTE } = await import("@/app/api/quote/route");

let ipCounter = 0;

function request(body: unknown, headers: Record<string, string> = {}) {
  ipCounter += 1;
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host: "localhost:3000",
      origin: "http://localhost:3000",
      "x-real-ip": `10.0.0.${ipCounter}`,
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const valid = {
  name: "Jane Doe",
  email: "jane@example.com",
  subject: "Hello",
  message: "I would like to know more about your ERP.",
  consent: true,
  startedAt: 0,
};

describe("POST /api/contact", () => {
  beforeEach(() => {
    forwardInquiry.mockReset();
    forwardInquiry.mockResolvedValue({ ok: true, reference: "ZX-ABC123" });
  });

  it("forwards a valid submission to the backend and returns its reference", async () => {
    const response = await POST(request({ ...valid, isAdmin: true }, { "user-agent": "TestBrowser/1.0" }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, reference: "ZX-ABC123" });
    expect(forwardInquiry).toHaveBeenCalledOnce();
    const [payload] = forwardInquiry.mock.calls[0];
    expect(payload).toMatchObject({
      type: "contact",
      name: "Jane Doe",
      email: "jane@example.com",
      subject: "Hello",
      consent: true,
      meta: { user_agent: "TestBrowser/1.0" },
    });
    expect(payload.meta.ip).toMatch(/^10\.0\.0\.\d+$/);
    // Spam-trap and unknown fields never reach the backend.
    expect(payload).not.toHaveProperty("isAdmin");
    expect(payload).not.toHaveProperty("hp");
    expect(payload).not.toHaveProperty("startedAt");
  });

  it("maps quote details to the backend message field and back", async () => {
    forwardInquiry.mockResolvedValue({ ok: false, reason: "invalid", fieldErrors: { message: ["Too short"] } });
    const quote = {
      name: "Rahim Uddin",
      email: "rahim@example.com",
      interest: "product:pos",
      budget: "Not sure yet",
      timeline: "1–3 months",
      details: "We run four branches and need one POS.",
      consent: true,
      startedAt: 0,
    };
    const response = await POST_QUOTE(
      new Request("http://localhost:3000/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json", host: "localhost:3000", "x-real-ip": "10.9.9.9" },
        body: JSON.stringify(quote),
      }),
    );
    const [payload] = forwardInquiry.mock.calls[0];
    expect(payload).toMatchObject({ type: "quote", interest: "POS Software", message: quote.details });
    expect(response.status).toBe(422);
    expect((await response.json()).fieldErrors).toEqual({ details: ["Too short"] });
  });

  it("returns field errors for invalid input", async () => {
    const response = await POST(request({ ...valid, email: "bad" }));
    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body.fieldErrors.email).toBeDefined();
    expect(forwardInquiry).not.toHaveBeenCalled();
  });

  it("silently drops honeypot submissions", async () => {
    const response = await POST(request({ ...valid, hp: "http://spam.example" }));
    expect(response.status).toBe(200);
    expect(forwardInquiry).not.toHaveBeenCalled();
  });

  it("silently drops submissions that are too fast", async () => {
    const response = await POST(request({ ...valid, startedAt: Date.now() }));
    expect(response.status).toBe(200);
    expect(forwardInquiry).not.toHaveBeenCalled();
  });

  it("rejects cross-origin requests", async () => {
    const response = await POST(request(valid, { origin: "https://evil.example" }));
    expect(response.status).toBe(403);
  });

  it("rejects non-JSON content", async () => {
    const response = await POST(request("name=x", { "content-type": "application/x-www-form-urlencoded" }));
    expect(response.status).toBe(415);
  });

  it("rejects malformed JSON", async () => {
    const response = await POST(request("{not json"));
    expect(response.status).toBe(400);
  });

  it("rate limits repeated submissions from one IP", async () => {
    const headers = { "x-real-ip": "203.0.113.7" };
    const statuses: number[] = [];
    for (let i = 0; i < 6; i += 1) {
      statuses.push((await POST(request(valid, headers))).status);
    }
    expect(statuses.slice(0, 5).every((status) => status === 200)).toBe(true);
    expect(statuses[5]).toBe(429);
  });

  it("returns 502 when the backend is unavailable", async () => {
    forwardInquiry.mockResolvedValue({ ok: false, reason: "unavailable" });
    const response = await POST(request(valid));
    expect(response.status).toBe(502);
  });
});
