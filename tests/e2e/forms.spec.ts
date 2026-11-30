import { expect, test } from "@playwright/test";

test("contact form shows validation errors for empty submission", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Name must be at least 2 characters")).toBeVisible();
  await expect(page.getByText("Email is required")).toBeVisible();
});

test("contact form submits successfully", async ({ page }) => {
  // Stub the API so E2E runs never send real email.
  await page.route("**/api/contact", (route) => route.fulfill({ status: 200, json: { ok: true } }));
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Jane Doe");
  await page.getByLabel("Work email").fill("jane@example.com");
  await page.getByLabel("Subject").fill("ERP demo");
  await page.getByLabel("How can we help?").fill("Please show me a demo of the ERP.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Thank you — message received")).toBeVisible();
});

test("quote form preselects the product from the URL", async ({ page }) => {
  await page.goto("/get-a-quote?product=erp");
  await expect(page.getByLabel("Interested in")).toHaveValue("product:erp");
});

test("API rejects invalid submissions", async ({ request, baseURL }) => {
  const response = await request.post("/api/contact", {
    headers: { origin: baseURL! },
    data: { name: "x", email: "invalid", message: "short" },
  });
  expect(response.status()).toBe(422);
  const body = await response.json();
  expect(body.ok).toBe(false);
  expect(body.fieldErrors.email).toBeDefined();
});

test("API rejects cross-origin submissions", async ({ request }) => {
  const response = await request.post("/api/quote", {
    headers: { origin: "https://evil.example" },
    data: {},
  });
  expect(response.status()).toBe(403);
});
