import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqList } from "@/components/sections/faq-list";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getProduct, products } from "@/config/products";
import { buildMetadata } from "@/lib/seo/metadata";
import { softwareApplicationJsonLd } from "@/lib/seo/structured-data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return buildMetadata({
    title: `${product.shortName} — ${product.name}`,
    description: product.summary,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const Icon = product.icon;

  return (
    <>
      <JsonLd data={softwareApplicationJsonLd(product)} />
      <PageHero
        eyebrow={product.name}
        title={product.tagline}
        description={product.description}
        media={product.media}
        breadcrumbs={[
          { name: "Products", path: "/products" },
          { name: product.shortName, path: `/products/${product.slug}` },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-6 text-base">
            <Link href={`/get-a-quote?product=${product.slug}`}>
              Request a demo
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base text-navy">
            <Link href="/contact">Talk to sales</Link>
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div className="rounded-3xl bg-linear-to-br from-navy to-brand p-8 text-white">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white/15">
              <Icon className="size-7" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-bold text-white">Why teams choose {product.name}</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-white/90">
                  <Check className="mt-0.5 size-5 shrink-0 text-cyan" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Features" title={`What you can do with ${product.name}`} />
            <FeatureGrid features={product.features} columns={2} className="mt-10" />
          </div>
        </div>
      </Section>

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold">Modules</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              {product.modules.map((module) => (
                <li key={module} className="flex items-center gap-2.5 text-navy/80">
                  <Check className="size-4 text-brand" aria-hidden="true" />
                  {module}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Ideal for</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {product.idealFor.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm font-medium text-navy/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Integrations</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              {product.integrations.map((integration) => (
                <li key={integration} className="flex items-center gap-2.5 text-navy/80">
                  <Check className="size-4 text-brand" aria-hidden="true" />
                  {integration}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title={`${product.shortName} questions`} />
        <div className="mt-10">
          <FaqList faqs={product.faqs} withStructuredData />
        </div>
      </Section>

      <CtaSection
        title={`See ${product.name} in action`}
        description="Book a personalized walkthrough with our team and get a proposal tailored to your business."
        primary={{ label: "Request a demo", href: `/get-a-quote?product=${product.slug}` }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
