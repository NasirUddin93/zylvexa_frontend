import Link from "next/link";
import { Clock, FileText, Mail, MapPin, MessageSquare, Phone, Share2 } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { SocialLinks, getSocialLinks } from "@/components/layout/social-links";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Talk to the Zylvexa team about business software, custom development or a partnership.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to our team"
        description="Questions about our products, a project idea or a partnership? Send us a message and we'll get back to you."
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <aside className="flex flex-col gap-5">
            <div className="rounded-2xl border border-border p-6">
              <Mail className="size-6 text-brand" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">Email us</h2>
              <p className="mt-1 text-sm text-muted-foreground">General inquiries</p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="mt-1 block font-medium text-brand hover:underline"
              >
                {siteConfig.contact.email}
              </a>
              <p className="mt-3 text-sm text-muted-foreground">Sales</p>
              <a
                href={`mailto:${siteConfig.contact.salesEmail}`}
                className="mt-1 block font-medium text-brand hover:underline"
              >
                {siteConfig.contact.salesEmail}
              </a>
            </div>
            {siteConfig.contact.phone || siteConfig.contact.address ? (
              <div className="rounded-2xl border border-border p-6">
                <Phone className="size-6 text-brand" aria-hidden="true" />
                <h2 className="mt-4 text-lg font-semibold">Call or visit</h2>
                {siteConfig.contact.phone ? (
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                    className="mt-1 block font-medium text-brand hover:underline"
                  >
                    {siteConfig.contact.phone}
                  </a>
                ) : null}
                {siteConfig.contact.address ? (
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-4" aria-hidden="true" />
                    {siteConfig.contact.address}
                  </p>
                ) : null}
              </div>
            ) : null}
            {getSocialLinks().length > 0 ? (
              <div className="rounded-2xl border border-border p-6">
                <Share2 className="size-6 text-brand" aria-hidden="true" />
                <h2 className="mt-4 text-lg font-semibold">Follow us</h2>
                <p className="mt-1 text-sm text-muted-foreground">News, product updates and project stories.</p>
                <SocialLinks tone="light" className="mt-4" />
              </div>
            ) : null}
            <div className="rounded-2xl border border-border p-6">
              <Clock className="size-6 text-brand" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">Response time</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                We usually respond within one business day. We work with clients across time zones.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <FileText className="size-6 text-brand" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">Need a proposal?</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Share your requirements and budget for a tailored quote.
              </p>
              <Link href="/get-a-quote" className="mt-3 inline-block font-medium text-brand hover:underline">
                Request a quote →
              </Link>
            </div>
          </aside>
          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm shadow-navy/5 sm:p-10">
            <div className="mb-8 flex items-center gap-3">
              <MessageSquare className="size-6 text-brand" aria-hidden="true" />
              <h2 className="text-2xl font-bold">Send us a message</h2>
            </div>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
