import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { CtaSection } from "@/components/sections/cta-section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { HeroVisual } from "@/components/sections/hero-visual";
import { Reveal } from "@/components/sections/reveal";
import { Section, SectionHeading } from "@/components/sections/section";
import { VideoShowcase } from "@/components/sections/video-showcase";
import { Button } from "@/components/ui/button";
import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import { caseStudies } from "@/content/case-studies";
import { capabilities, processSteps, securityPractices, technologies, whyChooseUs } from "@/content/company";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { CaseStudyCard } from "@/features/products/case-study-card";
import { ProductCard } from "@/features/products/product-card";
import { TestimonialsSection } from "@/features/testimonials/testimonials-section";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = {
  ...buildMetadata({
    title: `${siteConfig.name} — Intelligent Business Software`,
    description: siteConfig.description,
    path: "/",
  }),
  // The root layout's default title is used as-is (no "| Zylvexa" suffix).
  title: { absolute: `${siteConfig.name} — Intelligent Business Software` },
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-cyan/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-accent px-3 py-1 text-xs font-semibold text-brand">
              <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
              Business software &amp; engineering
            </p>
            <h1 className="mt-6 text-4xl leading-[1.08] font-bold sm:text-5xl lg:text-6xl">
              Intelligent Software. <span className="text-gradient">Smarter Businesses.</span> Unlimited Possibilities.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{siteConfig.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-6 text-base">
                <Link href="/products">
                  Explore Our Solutions
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base text-navy">
                <Link href="/contact">Talk to Our Team</Link>
              </Button>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy/70">
              {["Modular products", "Custom engineering", "Cloud-ready & secure"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 text-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Positioning strip */}
      <section aria-label="Technology foundation" className="border-y border-border bg-light/60">
        <div className="container-page flex flex-col items-center gap-5 py-8 lg:flex-row lg:justify-between">
          <p className="text-sm font-medium text-navy/70">Built on proven, modern technology</p>
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3">
            {technologies.slice(0, 8).map((tech) => (
              <li key={tech} className="text-sm font-semibold tracking-tight text-navy/55">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured products */}
      <Section id="products">
        <SectionHeading
          eyebrow="Our products"
          title="Software products that run your business"
          description="Modular platforms for retail, operations, commerce and hospitality — ready to deploy and built to be extended."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {products.map((product, index) => (
            <li key={product.slug}>
              <Reveal delay={index * 0.05} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Product video showcase */}
      <VideoShowcase />

      {/* Industries */}
      <Section tone="light" id="industries">
        <SectionHeading
          eyebrow="Solutions by industry"
          title="Designed around the way your industry works"
          description="We combine our products and engineering services into solutions that fit real operational needs."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <li key={industry.slug}>
                <Link
                  href={`/industries#${industry.slug}`}
                  className="group flex h-full gap-4 rounded-2xl border border-border bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy group-hover:text-brand">{industry.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{industry.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Why choose */}
      <Section id="why-zylvexa">
        <SectionHeading
          eyebrow="Why Zylvexa"
          title="A technology partner, not just a vendor"
          description="We combine product thinking with engineering discipline to deliver software that teams enjoy using and businesses can rely on."
        />
        <FeatureGrid features={whyChooseUs} className="mt-14" />
      </Section>

      {/* Capabilities & integrations */}
      <Section tone="navy" id="capabilities">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            align="left"
            invert
            eyebrow="Capabilities & integrations"
            title="Everything connects"
            description="Our products share data and integrate with the tools you already use — payment gateways, couriers, accounting software, booking channels and custom APIs."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-medium text-white"
              >
                <Check className="size-4 shrink-0 text-cyan" aria-hidden="true" />
                {capability}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Services */}
      <Section id="services">
        <SectionHeading
          eyebrow="Services"
          title="Engineering services that extend your capabilities"
          description="When you need something unique, our team designs, builds and operates it with you."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border p-6 transition-all hover:border-brand/30 hover:shadow-md"
                >
                  <Icon className="size-7 text-brand" aria-hidden="true" />
                  <span className="mt-5 font-semibold text-navy">{service.name}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand">
                    Learn more
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* How we work */}
      <Section tone="light" id="how-we-work">
        <SectionHeading
          eyebrow="How we work"
          title="A clear, collaborative delivery process"
          description="Predictable milestones, regular demos and transparent communication from first call to launch."
        />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-border bg-white p-6">
              <span className="text-sm font-bold text-brand">0{index + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Case studies */}
      <Section id="case-studies">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Case studies"
            title="Solving real business problems"
            description="How organizations use Zylvexa software to simplify operations."
          />
          <Button asChild variant="outline" size="lg" className="h-11 px-5 text-navy">
            <Link href="/case-studies">View all case studies</Link>
          </Button>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Technology & innovation */}
      <Section id="technology">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Technology & innovation"
              title="Modern architecture. Security by default."
              description="We build on a modern, well-supported stack and follow secure engineering practices so your systems stay fast, safe and maintainable for years."
            />
            <ul className="mt-8 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm font-medium text-navy/80"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid gap-4">
            {securityPractices.map((practice) => {
              const Icon = practice.icon ?? ShieldCheck;
              return (
                <li key={practice.title} className="flex gap-4 rounded-2xl border border-border bg-white p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy">{practice.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{practice.description}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
