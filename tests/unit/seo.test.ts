import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { products } from "@/config/products";
import { serializeJsonLd } from "@/lib/seo/structured-data";
import { buildMetadata } from "@/lib/seo/metadata";

describe("sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  it("includes the homepage and every product page", () => {
    expect(urls).toContain("https://zylvexa.com/");
    for (const product of products) {
      expect(urls).toContain(`https://zylvexa.com/products/${product.slug}`);
    }
  });

  it("has no duplicate URLs", () => {
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe("robots", () => {
  it("points to the sitemap and blocks the API", () => {
    const result = robots();
    expect(result.sitemap).toBe("https://zylvexa.com/sitemap.xml");
    expect(JSON.stringify(result.rules)).toContain("/api/");
  });
});

describe("buildMetadata", () => {
  it("sets canonical, Open Graph and Twitter values", () => {
    const metadata = buildMetadata({ title: "About", description: "About us", path: "/about" });
    expect(metadata.alternates?.canonical).toBe("/about");
    expect(metadata.openGraph?.title).toBe("About");
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });
});

describe("serializeJsonLd", () => {
  it("escapes characters that could close the script tag", () => {
    const output = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(output).not.toContain("</script>");
    expect(JSON.parse(output).name).toBe("</script><script>alert(1)</script>");
  });
});
