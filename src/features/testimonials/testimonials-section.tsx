import { Quote } from "lucide-react";
import { Section, SectionHeading } from "@/components/sections/section";
import { testimonials } from "@/content/testimonials";

export function TestimonialsSection() {
  return (
    <Section tone="light" id="testimonials">
      <SectionHeading
        eyebrow="Client endorsements"
        title="Trusted by the businesses we serve"
        description="Long-term partnerships built on reliable engineering and responsive support."
      />
      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <li key={testimonial.name}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-white p-7 shadow-sm shadow-navy/5">
              <Quote className="size-7 text-cyan" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-navy/85">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-brand to-cyan text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {testimonial.name.replace(/^Md\.\s*/, "").charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-navy">{testimonial.name}</span>
                  <span className="block text-sm text-muted-foreground">{testimonial.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
