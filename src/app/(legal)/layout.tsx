export default function LegalLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="container-page py-16 sm:py-20">
      <article className="mx-auto prose max-w-3xl prose-headings:text-navy prose-h1:text-4xl prose-a:text-brand">
        {children}
      </article>
    </div>
  );
}
