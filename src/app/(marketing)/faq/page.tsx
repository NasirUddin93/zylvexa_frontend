import { CtaSection } from "@/components/sections/cta-section";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { products } from "@/config/products";
import { generalFaqs } from "@/content/company";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Zylvexa products, services, pricing, support and hosting.",
  path: "/faq",
});

export default function FaqPage() {
  const productFaqs = products.flatMap((product) => product.faqs.slice(0, 1));
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Frequently asked questions"
        description="Can't find what you're looking for? Our team is happy to help."
        breadcrumbs={[{ name: "FAQs", path: "/faq" }]}
      />
      <Section>
        <SectionHeading eyebrow="General" title="About Zylvexa" />
        <div className="mt-10">
          <FaqList faqs={[...generalFaqs, ...productFaqs]} withStructuredData />
        </div>
      </Section>
      <CtaSection title="Still have questions?" primary={{ label: "Contact us", href: "/contact" }} />
    </>
  );
}
