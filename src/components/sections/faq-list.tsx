import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd } from "@/lib/seo/structured-data";
import type { Faq } from "@/types/content";

type FaqListProps = {
  faqs: Faq[];
  withStructuredData?: boolean;
};

/** Accessible FAQ list using native <details>, so it works without JavaScript. */
export function FaqList({ faqs, withStructuredData = false }: FaqListProps) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-border rounded-2xl border border-border bg-white">
      {withStructuredData ? <JsonLd data={faqJsonLd(faqs)} /> : null}
      {faqs.map((faq) => (
        <details key={faq.question} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-navy">
            {faq.question}
            <span
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-brand transition-transform group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
