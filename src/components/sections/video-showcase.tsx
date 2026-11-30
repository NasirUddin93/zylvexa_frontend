import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AutoplayVideo } from "@/components/media/autoplay-video";
import { CountUp } from "@/components/sections/count-up";
import { Section, SectionHeading } from "@/components/sections/section";
import { Button } from "@/components/ui/button";
import { companyStats } from "@/content/company";
import { showcaseClip } from "@/content/media";

const points = [
  "A sale at the counter updates online stock instantly",
  "Warehouse transfers reach accounting automatically",
  "Leadership sees every branch on one dashboard",
];

/** "See it in action" — the connected-workflow clip from the previous website plus animated stats. */
export function VideoShowcase() {
  return (
    <Section id="in-action">
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <AutoplayVideo media={showcaseClip} className="shadow-2xl ring-1 shadow-navy/15 ring-navy/10" />
        <div>
          <SectionHeading
            align="left"
            eyebrow="See it in action"
            title="Connected workflow across every department"
            description="Point of sale, e-commerce, inventory and accounting share one live dataset — so every team works from the same numbers."
          />
          <ul className="mt-6 flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-navy/85">
                <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {companyStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
                <dd className="text-3xl font-bold text-navy">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
          <Button asChild size="lg" className="mt-8 h-11 px-5">
            <Link href="/get-a-quote">
              Book a live demo
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
