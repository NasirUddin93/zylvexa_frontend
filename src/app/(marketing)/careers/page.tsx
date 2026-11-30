import { Briefcase, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { siteConfig } from "@/config/site";
import { openRoles, values } from "@/content/company";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Careers",
  description: "Join Zylvexa and help build intelligent software that powers businesses around the world.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build the future of business software"
        description="We're a product-minded engineering team solving real operational problems. If you care about craft, clarity and impact, we'd like to hear from you."
        breadcrumbs={[{ name: "Careers", path: "/careers" }]}
      />
      <Section>
        <SectionHeading align="left" eyebrow="Open positions" title="Current openings" />
        <ul className="mt-10 flex flex-col gap-4">
          {openRoles.map((role) => (
            <li
              key={role.title}
              className="flex flex-col gap-4 rounded-2xl border border-border p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold">{role.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{role.summary}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm text-navy/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="size-4" aria-hidden="true" />
                    {role.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-4" aria-hidden="true" />
                    {role.location}
                  </span>
                </div>
              </div>
              <a
                href={`mailto:${siteConfig.contact.careersEmail}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-brand px-5 text-sm font-medium text-white hover:bg-brand/90"
              >
                Apply
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-muted-foreground">
          Don&apos;t see the right role? Send your CV to{" "}
          <a href={`mailto:${siteConfig.contact.careersEmail}`} className="font-medium text-brand hover:underline">
            {siteConfig.contact.careersEmail}
          </a>
          .
        </p>
      </Section>
      <Section tone="light">
        <SectionHeading eyebrow="Culture" title="What we value" />
        <FeatureGrid features={values} columns={4} className="mt-12" />
      </Section>
    </>
  );
}
