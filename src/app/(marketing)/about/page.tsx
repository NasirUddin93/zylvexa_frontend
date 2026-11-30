import Image from "next/image";
import { Eye, Quote, Target } from "lucide-react";
import { CountUp } from "@/components/sections/count-up";
import { CtaSection } from "@/components/sections/cta-section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { ceoMessage, companyStats, mission, processSteps, values } from "@/content/company";
import { ceoPhoto, founderMessage, team } from "@/content/company/team";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Zylvexa (formerly Globix Tech) is a software company building intelligent business products and custom solutions for organizations worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Zylvexa"
        title="We build software that helps businesses work smarter"
        description={`Zylvexa, formerly ${siteConfig.formerName}, is a software and SaaS company focused on business operations. We create products for retail, operations, commerce, hospitality and education — and engineer custom solutions when standard software isn't enough.`}
        breadcrumbs={[{ name: "About Us", path: "/about" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading align="left" eyebrow="Our story" title="Products and engineering, under one roof" />
            <div className="mt-6 flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Many businesses still run on disconnected spreadsheets, aging desktop software and tools that don&apos;t
                talk to each other. We started as {siteConfig.formerName} to change that — with modern, connected
                software that is straightforward to adopt and powerful enough to grow with you. Today we continue that
                work as Zylvexa, serving clients at home and internationally.
              </p>
              <p>
                Headquartered in {siteConfig.contact.address || "Bangladesh"}, our team combines product development
                with hands-on engineering services. That means you can start with a proven product and tailor it to your
                workflow, or build something entirely new with the same team.
              </p>
            </div>
          </div>
          <div id="mission" className="grid scroll-mt-24 gap-5">
            <div className="rounded-3xl bg-linear-to-br from-navy to-brand p-8 text-white">
              <Target className="size-8 text-cyan" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-bold text-white">Our mission</h2>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{mission.mission}</p>
            </div>
            <div className="rounded-3xl border border-border bg-light p-8">
              <Eye className="size-8 text-brand" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-bold">Our vision</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{mission.vision}</p>
            </div>
          </div>
        </div>
      </Section>

      <section aria-label="Track record" className="border-y border-border bg-navy">
        <dl className="container-page grid gap-8 py-12 text-center sm:grid-cols-3">
          {companyStats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-sm text-white/70">{stat.label}</dt>
              <dd className="mt-1 text-4xl font-bold text-white">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Section id="leadership">
        <figure className="mx-auto grid max-w-5xl gap-10 rounded-3xl border border-border bg-white p-8 shadow-sm shadow-navy/5 sm:p-12 lg:grid-cols-[auto_1fr] lg:items-start">
          <div className="flex flex-col items-center gap-4 text-center lg:w-56">
            <Image
              src={ceoPhoto}
              alt={`Portrait of ${ceoMessage.name}`}
              width={176}
              height={176}
              className="size-44 rounded-full object-cover shadow-xl ring-4 shadow-navy/15 ring-white"
            />
            <figcaption>
              <span className="block text-lg font-semibold text-navy">{ceoMessage.name}</span>
              <span className="block text-sm text-muted-foreground">
                {ceoMessage.role}, {siteConfig.name}
              </span>
            </figcaption>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">Message from our CEO</p>
            <Quote className="mt-4 size-8 text-cyan" aria-hidden="true" />
            <blockquote className="mt-3 text-xl leading-relaxed font-medium text-navy sm:text-2xl">
              {ceoMessage.quote}
            </blockquote>
            <p className="mt-5 leading-relaxed text-muted-foreground">{ceoMessage.body}</p>
          </div>
        </figure>
      </Section>

      <Section tone="light" id="founder">
        <figure className="mx-auto max-w-4xl">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <Image
              src={founderMessage.photo}
              alt={`Portrait of ${founderMessage.name}`}
              width={144}
              height={144}
              className="size-36 shrink-0 rounded-full object-cover shadow-xl ring-4 shadow-navy/15 ring-white"
            />
            <div>
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">Message from our founder</p>
              <figcaption className="mt-2">
                <span className="block text-2xl font-bold text-navy">{founderMessage.name}</span>
                <span className="block text-muted-foreground">{founderMessage.role}</span>
              </figcaption>
            </div>
          </div>
          <blockquote className="mt-10 border-l-4 border-cyan pl-6 text-xl leading-relaxed font-medium text-navy italic sm:text-2xl">
            “{founderMessage.quote}”
          </blockquote>
          <div className="mt-8 flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
            {founderMessage.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </figure>
      </Section>

      <Section id="team">
        <SectionHeading
          eyebrow="Our team"
          title="The people behind Zylvexa"
          description="Engineers, researchers and designers who turn business problems into reliable software."
        />
        <ul className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((member) => (
            <li key={member.name} className="group text-center">
              <div className="overflow-hidden rounded-2xl bg-light">
                <Image
                  src={member.photo}
                  alt={`Portrait of ${member.name}`}
                  width={320}
                  height={320}
                  sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 font-semibold text-navy">{member.name}</p>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="light">
        <SectionHeading eyebrow="Our values" title="What guides our work" />
        <FeatureGrid features={values} columns={4} className="mt-12" />
      </Section>

      <Section>
        <SectionHeading eyebrow="How we work" title="Partnership from discovery to growth" />
        <FeatureGrid features={processSteps} columns={4} className="mt-12" />
      </Section>

      <CtaSection
        title="Let's build what's next together"
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Join our team", href: "/careers" }}
      />
    </>
  );
}
