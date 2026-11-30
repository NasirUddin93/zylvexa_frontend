import type { MetadataRoute } from "next";
import { products } from "@/config/products";
import { blogPosts } from "@/content/blog";
import { caseStudies } from "@/content/case-studies";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo/metadata";

/** Bump when site-wide content changes significantly. */
const SITE_UPDATED = "2026-11-30";

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"],
  lastModified = SITE_UPDATED,
): Entry {
  return { url: absoluteUrl(path), lastModified, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", 1, "weekly"),
    entry("/products", 0.9, "monthly"),
    ...products.map((product) => entry(`/products/${product.slug}`, 0.9, "monthly")),
    entry("/services", 0.8, "monthly"),
    ...services.map((service) => entry(`/services/${service.slug}`, 0.8, "monthly")),
    entry("/industries", 0.7, "monthly"),
    entry("/about", 0.6, "yearly"),
    entry("/careers", 0.5, "monthly"),
    entry("/contact", 0.7, "yearly"),
    entry("/get-a-quote", 0.8, "yearly"),
    entry("/case-studies", 0.6, "monthly"),
    ...caseStudies.map((study) => entry(`/case-studies/${study.slug}`, 0.6, "yearly")),
    entry("/blog", 0.7, "weekly"),
    ...blogPosts.map((post) => entry(`/blog/${post.slug}`, 0.6, "yearly", post.date)),
    entry("/faq", 0.5, "monthly"),
    entry("/docs", 0.3, "monthly"),
    entry("/privacy-policy", 0.2, "yearly"),
    entry("/terms-of-service", 0.2, "yearly"),
    entry("/cookie-policy", 0.2, "yearly"),
  ];
}
