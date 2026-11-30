import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { blogPosts } from "@/content/blog";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Blog — Insights on Business Software",
  description:
    "Practical insights on POS, ERP, e-commerce, hospitality software and digital transformation from the Zylvexa team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Insights for smarter operations"
        description="Practical guidance on business software, digital transformation and building technology that lasts."
        breadcrumbs={[{ name: "Blog", path: "/blog" }]}
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border transition-shadow hover:shadow-lg hover:shadow-navy/10">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt=""
                    width={640}
                    height={360}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="aspect-video w-full bg-linear-to-br from-navy to-brand" aria-hidden="true" />
                )}
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold tracking-wide text-brand uppercase">{post.category}</p>
                  <h2 className="mt-3 text-lg leading-snug font-semibold">
                    <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-6 text-sm text-navy/60">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand">
                      Read
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
