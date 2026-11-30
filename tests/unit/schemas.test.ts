import { describe, expect, it } from "vitest";
import { contactSchema, quoteSchema } from "@/lib/schemas/inquiry";

const validContact = {
  name: "Jane Doe",
  email: "jane@example.com",
  company: "Acme",
  subject: "ERP demo",
  message: "We'd like to see a demo of the ERP.",
  consent: true,
};

const validQuote = {
  name: "Jane Doe",
  email: "jane@example.com",
  company: "",
  phone: "+1 555 0100",
  country: "Canada",
  interest: "product:pos",
  budget: "Not sure yet",
  timeline: "1–3 months",
  details: "We run four retail branches and need a shared POS.",
  consent: true,
};

describe("contactSchema", () => {
  it("accepts a valid submission and trims values", () => {
    const result = contactSchema.safeParse({ ...validContact, name: "  Jane Doe  " });
    expect(result.success).toBe(true);
    expect(result.success && result.data.name).toBe("Jane Doe");
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({ ...validContact, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects header injection attempts in single-line fields", () => {
    const result = contactSchema.safeParse({ ...validContact, subject: "Hi\r\nBcc: victim@example.com" });
    expect(result.success).toBe(false);
  });

  it("requires consent", () => {
    const result = contactSchema.safeParse({ ...validContact, consent: false });
    expect(result.success).toBe(false);
  });

  it("rejects overly long messages", () => {
    const result = contactSchema.safeParse({ ...validContact, message: "a".repeat(5001) });
    expect(result.success).toBe(false);
  });

  it("strips unknown fields", () => {
    const result = contactSchema.safeParse({ ...validContact, isAdmin: true });
    expect(result.success && "isAdmin" in result.data).toBe(false);
  });
});

describe("quoteSchema", () => {
  it("accepts a valid quote request", () => {
    expect(quoteSchema.safeParse(validQuote).success).toBe(true);
  });

  it("rejects unknown interest values", () => {
    expect(quoteSchema.safeParse({ ...validQuote, interest: "product:unknown" }).success).toBe(false);
  });

  it("rejects malformed phone numbers", () => {
    expect(quoteSchema.safeParse({ ...validQuote, phone: "call me maybe" }).success).toBe(false);
  });

  it("allows optional fields to be empty", () => {
    expect(quoteSchema.safeParse({ ...validQuote, phone: "", country: "" }).success).toBe(true);
  });
});
