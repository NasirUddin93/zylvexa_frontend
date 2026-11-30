import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/sections/cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { blogPosts, getBlogPost } from "@/content/blog";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleJsonLd } from "@/lib/seo/structured-data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const { default: Content } = await import(`@/content/blog/${post.slug}.mdx`);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.description}
        breadcrumbs={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      >
        <p className="text-sm text-navy/60">
          {post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
        </p>
      </PageHero>
      <article className="container-page py-16">
        {post.image ? (
          <Image
            src={post.image}
            alt=""
            width={1280}
            height={720}
            sizes="(min-width: 768px) 768px, 100vw"
            priority
            className="mx-auto mb-12 aspect-video w-full max-w-3xl rounded-3xl object-cover"
          />
        ) : null}
        <div className="mx-auto prose prose-lg max-w-3xl prose-headings:text-navy prose-a:text-brand prose-strong:text-navy">
          <Content />
        </div>
      </article>
      <CtaSection />
    </>
  );
}
