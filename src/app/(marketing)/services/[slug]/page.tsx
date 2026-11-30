import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { Button } from "@/components/ui/button";
import { getService, services } from "@/content/services";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({ title: service.name, description: service.summary, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow={service.name}
        title={service.tagline}
        description={service.description}
        media={service.media}
        breadcrumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
      >
        <Button asChild size="lg" className="h-12 px-6 text-base">
          <Link href={`/get-a-quote?service=${service.slug}`}>
            Discuss your project
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="What we deliver" title="Scope of work" />
            <ul className="mt-8 grid gap-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-border p-4 text-navy/85">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Process" title="How we deliver" />
            <ol className="mt-8 flex flex-col gap-4">
              {service.process.map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-xl bg-light p-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-navy">{step.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{step.description}</span>
                  </span>
                </li>
              ))}
            </ol>
            <h3 className="mt-10 text-lg font-semibold">Technologies</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-navy/80"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <SectionHeading eyebrow="FAQ" title="Common questions" />
        <div className="mt-10">
          <FaqList faqs={service.faqs} withStructuredData />
        </div>
      </Section>

      <CtaSection
        title="Let's talk about your project"
        primary={{ label: "Get a Quote", href: `/get-a-quote?service=${service.slug}` }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
