import Image from "next/image";
import Link from "next/link";
import { CtaSection } from "@/components/sections/cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { getProduct } from "@/config/products";
import { industries } from "@/content/industries";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Industry Solutions",
  description:
    "Software solutions for retail, hospitality, food & beverage, manufacturing, distribution and healthcare businesses.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Solutions for the industries we serve"
        description="We combine Zylvexa products and engineering services to address the specific challenges of your industry."
        breadcrumbs={[{ name: "Industries", path: "/industries" }]}
      />
      <Section>
        <div className="flex flex-col gap-8">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <article
                key={industry.slug}
                id={industry.slug}
                className="grid scroll-mt-24 gap-8 rounded-3xl border border-border p-7 sm:p-10 lg:grid-cols-[1fr_1fr_1fr]"
              >
                <div>
                  {industry.image ? (
                    <Image
                      src={industry.image}
                      alt={`${industry.name} business using connected software`}
                      width={640}
                      height={360}
                      sizes="(min-width: 1024px) 380px, 90vw"
                      className="mb-6 aspect-video w-full rounded-2xl object-cover"
                    />
                  ) : null}
                  <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold">{industry.name}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{industry.summary}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-wide text-navy/60 uppercase">Common challenges</h3>
                  <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-navy/80 marker:text-navy/30">
                    {industry.challenges.map((challenge) => (
                      <li key={challenge}>{challenge}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-wide text-navy/60 uppercase">How we help</h3>
                  <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-navy/80 marker:text-brand">
                    {industry.solutions.map((solution) => (
                      <li key={solution}>{solution}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {industry.products.map((slug) => {
                      const product = getProduct(slug);
                      if (!product) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/products/${slug}`}
                          className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-brand hover:bg-brand hover:text-white"
                        >
                          {product.shortName}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
