import { CtaSection } from "@/components/sections/cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { caseStudies } from "@/content/case-studies";
import { CaseStudyCard } from "@/features/products/case-study-card";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Case Studies",
  description: "See how businesses use Zylvexa products and engineering services to simplify their operations.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Case studies"
        description="How we help organizations replace manual work and disconnected tools with connected, reliable software."
        breadcrumbs={[{ name: "Case Studies", path: "/case-studies" }]}
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>
      </Section>
      <CtaSection title="Have a similar challenge?" />
    </>
  );
}
