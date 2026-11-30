import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CtaSection } from "@/components/sections/cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { processSteps } from "@/content/company";
import { services } from "@/content/services";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Software Development Services",
  description:
    "Custom software development, web development, API integration and cloud solutions from Zylvexa's engineering team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Engineering services for ambitious businesses"
        description="From custom applications to integrations and cloud infrastructure, our team builds and operates software that moves your business forward."
        breadcrumbs={[{ name: "Services", path: "/services" }]}
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.slug}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-border p-7 transition-shadow hover:shadow-lg hover:shadow-navy/10">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 text-xl font-semibold">
                    <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                      {service.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-navy/80">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-brand">
                    Learn more
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section tone="light">
        <SectionHeading eyebrow="How we work" title="A delivery process you can rely on" />
        <FeatureGrid features={processSteps} columns={4} className="mt-12" />
      </Section>
      <CtaSection />
    </>
  );
}
