import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { AddToCartBox } from "@/components/shop/AddToCartBox";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { Badge } from "@/components/ui/badge";
import { fetchProductBySlug, getShopStatus } from "@/lib/shop/backend-client";
import { formatMoney } from "@/lib/schemas/shop";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const status = await getShopStatus();
  if (!status.enabled) return { title: "Shop" };
  const product = await fetchProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.short_description ?? `${product.name} (${product.sku}) — available at Zylvexa Shop.`,
  };
}

async function ProductDetailContent({ slugPromise }: { slugPromise: Promise<{ slug: string }> }) {
  const { slug } = await slugPromise;
  const [status, product] = await Promise.all([getShopStatus(), fetchProductBySlug(slug)]);

  if (!product) {
    notFound();
  }

  const symbol = status.currency_symbol || "৳";
  const gallery =
    product.images.length > 0
      ? product.images
      : product.image_path
        ? [{ id: 0, image_path: product.image_path, alt_text: product.name, is_primary: true }]
        : [];

  const groupedSpecs = new Map<string, typeof product.specifications>();
  for (const spec of product.specifications) {
    const existing = groupedSpecs.get(spec.group) ?? [];
    existing.push(spec);
    groupedSpecs.set(spec.group, existing);
  }

  return (
    <div className="container-page space-y-16 py-10">
      <div>
        <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Shop
        </Link>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={gallery} productName={product.name} />

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {product.category ? (
                <Link href={`/shop?category=${encodeURIComponent(product.category.slug)}`}>
                  <Badge variant="secondary">{product.category.name}</Badge>
                </Link>
              ) : null}
              {product.brand ? (
                <Link href={`/shop?brand=${encodeURIComponent(product.brand.slug)}`}>
                  <Badge variant="outline">{product.brand.name}</Badge>
                </Link>
              ) : null}
              <span className="text-xs text-muted-foreground">SKU: {product.sku}</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{product.name}</h1>
            {product.short_description ? (
              <p className="text-base text-muted-foreground">{product.short_description}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-baseline gap-3 border-y border-border py-4">
            <span className="text-3xl font-bold text-navy">{formatMoney(product.effective_price, symbol)}</span>
            {product.discount_price ? (
              <span className="text-lg text-muted-foreground line-through">
                {formatMoney(product.regular_price, symbol)}
              </span>
            ) : null}
            {product.discount_percentage ? (
              <Badge className="bg-brand text-white">Save {product.discount_percentage}%</Badge>
            ) : null}
          </div>

          <div className="flex items-center gap-2 text-sm font-medium">
            {product.is_in_stock ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                In Stock ({product.stock_quantity} available)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-destructive">
                <XCircle className="size-4" aria-hidden="true" />
                Out of Stock
              </span>
            )}
          </div>

          <AddToCartBox productId={product.id} maxStock={product.stock_quantity} isInStock={product.is_in_stock} />

          <div className="space-y-3 pt-4">
            <h2 className="text-lg font-semibold text-navy">Product Description</h2>
            <div
              className="prose prose-sm max-w-none text-foreground"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        </div>
      </div>

      {groupedSpecs.size > 0 ? (
        <section aria-labelledby="specs-heading" className="space-y-5">
          <h2 id="specs-heading" className="text-2xl font-bold text-navy">
            Technical Specifications
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {Array.from(groupedSpecs.entries()).map(([groupName, rows]) => (
              <div key={groupName} className="overflow-hidden rounded-2xl border border-border bg-white">
                <div className="border-b border-border bg-light px-5 py-3 text-sm font-semibold text-navy">
                  {groupName}
                </div>
                <dl className="divide-y divide-border">
                  {rows.map((spec) => (
                    <div key={`${groupName}-${spec.name}`} className="grid grid-cols-2 gap-4 px-5 py-3 text-sm">
                      <dt className="font-medium text-muted-foreground">{spec.name}</dt>
                      <dd className="font-semibold text-navy">
                        {spec.value}
                        {spec.unit ? ` ${spec.unit}` : ""}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {product.related_products.length > 0 ? (
        <section aria-labelledby="related-heading" className="space-y-5">
          <h2 id="related-heading" className="text-2xl font-bold text-navy">
            Related Products
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {product.related_products.map((item) => (
              <ProductCard key={item.id} product={item} currencySymbol={symbol} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="container-page py-16 text-sm text-muted-foreground">Loading product…</div>}>
      <ProductDetailContent slugPromise={params} />
    </Suspense>
  );
}
