import { CtaSection } from "@/components/sections/cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { products } from "@/config/products";
import { ProductCard } from "@/features/products/product-card";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Business Software Products — POS, ERP, E-Commerce & Hotel",
  description:
    "Explore Zylvexa's business software products: POS, ERP, e-commerce and hotel management platforms built to connect your operations.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Business software built to work together"
        description="Each Zylvexa product solves a core operational need on its own — and becomes even more powerful when connected to the others."
        breadcrumbs={[{ name: "Products", path: "/products" }]}
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="light">
        <SectionHeading
          eyebrow="Connected platform"
          title="One ecosystem, shared data"
          description="Sales from your POS and online store update inventory and finance in your ERP automatically. Hotel restaurant charges flow to guest folios and accounts. Less re-entry, fewer errors, better decisions."
        />
      </Section>
      <CtaSection
        title="Not sure which product fits?"
        description="Tell us about your business and we'll recommend the right combination of products and services."
      />
    </>
  );
}
