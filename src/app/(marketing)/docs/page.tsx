import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { products } from "@/config/products";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Documentation",
  description: "Product documentation, guides and technical resources for Zylvexa software.",
  path: "/docs",
});

export default function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Documentation"
        description="Product guides and technical documentation are being prepared and will be published at docs.zylvexa.com. Existing customers receive onboarding guides directly from our team."
        breadcrumbs={[{ name: "Documentation", path: "/docs" }]}
      />
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2">
          {products.map((product) => (
            <li key={product.slug} className="rounded-2xl border border-border p-6">
              <BookOpen className="size-6 text-brand" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">{product.name} guide</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Setup, configuration and day-to-day usage for {product.shortName.toLowerCase()}.
              </p>
              <p className="mt-4 text-sm font-medium text-navy/60">Coming soon</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-muted-foreground">
          Need documentation now?{" "}
          <Link href="/contact" className="font-medium text-brand hover:underline">
            Contact our team
          </Link>{" "}
          and we&apos;ll share the relevant guides.
        </p>
      </Section>
    </>
  );
}
