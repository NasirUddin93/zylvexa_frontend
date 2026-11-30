/**
 * Known slugs for dynamic routes, kept dependency-free so `proxy.ts` stays tiny.
 * tests/unit/route-slugs.test.ts fails if these drift from the content files.
 */
export const routeSlugs = {
  products: ["pos", "erp", "ecommerce", "hotel-management", "school-management"],
  services: [
    "custom-software",
    "web-development",
    "api-integration",
    "cloud-solutions",
    "mobile-app-development",
    "ai-data-solutions",
  ],
  "case-studies": ["school-management-dhaka", "multi-vendor-marketplace", "hospital-pharmacy-erp"],
  blog: [
    "choosing-the-right-pos-system",
    "erp-implementation-in-phases",
    "connected-hotel-operations",
    "strategic-it-consulting-roi",
    "custom-ecommerce-vs-saas",
    "why-school-needs-management-system",
    "inventory-software-features",
  ],
} as const satisfies Record<string, readonly string[]>;

export type DynamicSection = keyof typeof routeSlugs;
