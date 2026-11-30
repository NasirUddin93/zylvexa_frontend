import { expect, test } from "@playwright/test";

test("desktop navigation menus link to pages", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop only");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });

  await nav.getByRole("button", { name: "Products" }).click();
  await nav.getByRole("link", { name: /ERP Software/ }).click();
  await expect(page).toHaveURL(/\/products\/erp$/);

  await nav.getByRole("button", { name: "Services" }).click();
  await nav.getByRole("link", { name: /API Integration/ }).click();
  await expect(page).toHaveURL(/\/services\/api-integration$/);

  // Escape closes an open menu.
  await nav.getByRole("button", { name: "Company" }).click();
  await expect(nav.getByRole("link", { name: /About Us/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav.getByRole("link", { name: /About Us/ })).toBeHidden();
});

test("mobile navigation opens and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Products" }).click();
  await dialog.getByRole("link", { name: "Hotel Management" }).click();
  await expect(page).toHaveURL(/\/products\/hotel-management$/);
  await expect(dialog).toBeHidden();
});

test("all internal links on the homepage resolve", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page
    .locator('a[href^="/"]')
    .evaluateAll((links) =>
      Array.from(new Set(links.map((link) => (link as HTMLAnchorElement).getAttribute("href")!.split("#")[0]))),
    );
  expect(hrefs.length).toBeGreaterThan(20);
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
  }
});

test("hero CTAs lead to solutions and contact", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore Our Solutions" }).click();
  await expect(page).toHaveURL(/\/products$/);
  await page.goto("/");
  await page.getByRole("link", { name: "Talk to Our Team" }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
});
