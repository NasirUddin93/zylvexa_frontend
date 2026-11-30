import { Check } from "lucide-react";
import { QuoteForm } from "@/components/forms/quote-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Get a Quote",
  description: "Request a tailored proposal for Zylvexa products or custom software development services.",
  path: "/get-a-quote",
});

const nextSteps = [
  "We review your requirements",
  "A specialist schedules a discovery call",
  "You receive a tailored proposal and timeline",
];

export default function GetAQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title="Tell us about your project"
        description="Share a few details and we'll prepare a proposal that fits your goals, timeline and budget."
        breadcrumbs={[{ name: "Get a Quote", path: "/get-a-quote" }]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm shadow-navy/5 sm:p-10">
            <QuoteForm />
          </div>
          <aside className="h-fit rounded-3xl bg-navy p-8 text-white lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-white">What happens next?</h2>
            <ol className="mt-6 flex flex-col gap-5">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-cyan">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-white/85">{step}</span>
                </li>
              ))}
            </ol>
            <ul className="mt-8 flex flex-col gap-2.5 border-t border-white/10 pt-6 text-sm text-white/75">
              {["No obligation", "Your data stays confidential", "Response within one business day"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 text-cyan" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
