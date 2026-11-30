import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { AutoplayVideo } from "@/components/media/autoplay-video";
import { JsonLd } from "@/components/seo/json-ld";
import { cn } from "@/lib/utils";
import type { VideoMedia } from "@/types/content";
import { breadcrumbJsonLd } from "@/lib/seo/structured-data";

type Crumb = { name: string; path: string };

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
  /** Optional product/service clip shown beside the text on large screens. */
  media?: VideoMedia;
};

/** Standard hero for inner pages, with optional breadcrumbs + BreadcrumbList JSON-LD. */
export function PageHero({ eyebrow, title, description, breadcrumbs, children, media }: PageHeroProps) {
  const crumbs = breadcrumbs ? [{ name: "Home", path: "/" }, ...breadcrumbs] : undefined;

  return (
    <section className="relative overflow-hidden border-b border-border bg-light">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-cyan/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page relative py-16 sm:py-20">
        {crumbs ? (
          <>
            <JsonLd data={breadcrumbJsonLd(crumbs)} />
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
                {crumbs.map((crumb, index) => {
                  const isLast = index === crumbs.length - 1;
                  return (
                    <li key={crumb.path} className="flex items-center gap-1">
                      {isLast ? (
                        <span aria-current="page" className="font-medium text-navy">
                          {crumb.name}
                        </span>
                      ) : (
                        <>
                          <Link href={crumb.path} className="hover:text-navy">
                            {crumb.name}
                          </Link>
                          <ChevronRight className="size-3.5" aria-hidden="true" />
                        </>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          </>
        ) : null}
        <div className={cn(media && "grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14")}>
          <div className="max-w-3xl">
            {eyebrow ? <p className="text-sm font-semibold tracking-wide text-brand uppercase">{eyebrow}</p> : null}
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{title}</h1>
            {description ? <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
          {media ? (
            <AutoplayVideo media={media} priority className="shadow-2xl ring-1 shadow-navy/20 ring-navy/10" />
          ) : null}
        </div>
      </div>
    </section>
  );
}
