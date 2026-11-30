import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type CtaSectionProps = {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function CtaSection({
  title = "Ready to build something smarter?",
  description = "Tell us about your business and goals. Our team will recommend the right products and services — no obligation.",
  primary = { label: "Talk to Our Team", href: "/contact" },
  secondary = { label: "Get a Quote", href: "/get-a-quote" },
}: CtaSectionProps) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-navy via-[#0a3a9a] to-brand px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 invert" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-cyan/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg text-white/80">{description}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 bg-white px-6 text-base text-navy hover:bg-white/90">
                <Link href={primary.href}>
                  {primary.label}
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-white/40 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
              >
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
