import { fetchProducts } from "@/lib/shop/backend-client";
import { bffJson } from "@/lib/shop/bff";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams.entries());
  const data = await fetchProducts(params);
  return bffJson({ ok: true, data: data.items, meta: data.meta });
}
