import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/types/content";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-lg hover:shadow-navy/10">
      {study.image ? (
        <Image
          src={study.image}
          alt=""
          width={640}
          height={360}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-7">
        <p className="text-xs font-semibold tracking-wide text-brand uppercase">{study.industry}</p>
        <h3 className="mt-3 text-lg leading-snug font-semibold">
          <Link href={`/case-studies/${study.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
            {study.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{study.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-brand">
          Read case study
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
