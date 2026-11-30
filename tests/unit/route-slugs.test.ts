import { describe, expect, it } from "vitest";
import { products } from "@/config/products";
import { routeSlugs } from "@/config/route-slugs";
import { blogPosts } from "@/content/blog";
import { caseStudies } from "@/content/case-studies";
import { services } from "@/content/services";

describe("routeSlugs", () => {
  it("matches the content for every dynamic section", () => {
    expect([...routeSlugs.products].sort()).toEqual(products.map((p) => p.slug).sort());
    expect([...routeSlugs.services].sort()).toEqual(services.map((s) => s.slug).sort());
    expect([...routeSlugs["case-studies"]].sort()).toEqual(caseStudies.map((c) => c.slug).sort());
    expect([...routeSlugs.blog].sort()).toEqual(blogPosts.map((b) => b.slug).sort());
  });
});
