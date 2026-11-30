import { expect, test } from "@playwright/test";
import { products } from "../../src/config/products";

const primaryPages = [
  { path: "/", heading: /Intelligent Software/ },
  { path: "/products", heading: /Business software built to work together/ },
  { path: "/services", heading: /Engineering services/ },
  { path: "/industries", heading: /Solutions for the industries/ },
  { path: "/about", heading: /We build software/ },
  { path: "/careers", heading: /Build the future/ },
  { path: "/blog", heading: /Insights/ },
  { path: "/case-studies", heading: /Case studies/ },
  { path: "/faq", heading: /Frequently asked questions/ },
  { path: "/contact", heading: /Talk to our team/ },
  { path: "/get-a-quote", heading: /Tell us about your project/ },
  { path: "/privacy-policy", heading: /Privacy Policy/ },
  { path: "/terms-of-service", heading: /Terms of Service/ },
  { path: "/cookie-policy", heading: /Cookie Policy/ },
];

test.describe("primary pages", () => {
  for (const { path, heading } of primaryPages) {
    test(`${path} renders with metadata`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);

      // Unique title and description, canonical URL on the primary domain.
      await expect(page).toHaveTitle(/Zylvexa/);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThan(40);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toBe(`https://zylvexa.com${path === "/" ? "" : path}`);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    });
  }
});

test.describe("product pages", () => {
  for (const product of products) {
    test(`${product.slug} shows correct product information`, async ({ page }) => {
      await page.goto(`/products/${product.slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(product.tagline);
      for (const feature of product.features.slice(0, 3)) {
        await expect(page.getByRole("heading", { name: feature.title, exact: true })).toBeVisible();
      }
      const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(jsonLd.some((text) => text.includes('"SoftwareApplication"'))).toBe(true);
    });
  }
});

test("blog posts render MDX content", async ({ page }) => {
  await page.goto("/blog");
  await page.getByRole("link", { name: /How to choose the right POS system/ }).click();
  await expect(page).toHaveURL(/\/blog\/choosing-the-right-pos-system$/);
  await expect(page.getByRole("heading", { name: "1. Start with inventory, not checkout" })).toBeVisible();
});

test("unknown routes return the 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();

  const productResponse = await page.goto("/products/not-a-product");
  expect(productResponse?.status()).toBe(404);
});

test("SEO files are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain("Sitemap: https://zylvexa.com/sitemap.xml");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("https://zylvexa.com/products/hotel-management");

  const health = await request.get("/api/health");
  expect(health.ok()).toBe(true);
  expect(await health.json()).toMatchObject({ status: "ok" });
});

test("product pages show a lazily loaded clip with a poster and pause control", async ({ page }) => {
  await page.goto("/products/pos");
  const video = page.locator("video").first();
  await expect(video).toHaveAttribute("poster", "/media/posters/pos.jpg");
  await expect(video).toHaveAttribute("aria-label", /POS/);
  await expect(page.getByRole("button", { name: /pause video|play video/i })).toBeAttached();
  const clip = await page.request.get("/media/videos/pos.mp4");
  expect(clip.ok()).toBe(true);
  expect(clip.headers()["content-type"]).toContain("video/mp4");
});

test("about page shows leadership and the team", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("img", { name: "Portrait of Syed Mominul Islam" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Portrait of Nasir Uddin" })).toBeVisible();
  await expect(page.locator("#team li")).toHaveCount(9);
});

test("homepage shows testimonials", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#testimonials figure")).toHaveCount(3);
});
