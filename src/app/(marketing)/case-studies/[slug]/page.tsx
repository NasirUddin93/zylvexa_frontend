import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { CtaSection } from "@/components/sections/cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { getProduct } from "@/config/products";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return buildMetadata({ title: study.title, description: study.summary, path: `/case-studies/${study.slug}` });
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const related = [
    ...study.products
      .map((s) => getProduct(s))
      .filter((p) => p !== undefined)
      .map((p) => ({ label: p.shortName, href: `/products/${p.slug}` })),
    ...study.services
      .map((s) => getService(s))
      .filter((s) => s !== undefined)
      .map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  ];

  return (
    <>
      <PageHero
        eyebrow={`${study.industry} · ${study.client}`}
        title={study.title}
        description={study.summary}
        breadcrumbs={[
          { name: "Case Studies", path: "/case-studies" },
          { name: study.client, path: `/case-studies/${study.slug}` },
        ]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <article className="flex flex-col gap-10">
            {study.image ? (
              <Image
                src={study.image}
                alt={`${study.industry}: ${study.title}`}
                width={1280}
                height={720}
                sizes="(min-width: 1024px) 760px, 100vw"
                priority
                className="aspect-video w-full rounded-3xl object-cover"
              />
            ) : null}
            <div>
              <h2 className="text-2xl font-bold">The challenge</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{study.challenge}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">The solution</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {study.solution.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-navy/85">
                    <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold">The outcome</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {study.outcomes.map((item) => (
                  <li key={item} className="rounded-2xl bg-light p-5 text-sm font-medium text-navy">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <aside className="h-fit rounded-2xl border border-border p-6 lg:sticky lg:top-24">
            <h2 className="text-sm font-semibold tracking-wide text-navy/60 uppercase">Solutions used</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-medium text-brand hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
      <CtaSection title="Facing a similar challenge?" />
    </>
  );
}
