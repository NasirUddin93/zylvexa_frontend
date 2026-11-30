import { NextResponse, type NextRequest } from "next/server";
import { routeSlugs, type DynamicSection } from "@/config/route-slugs";

/**
 * With Cache Components, a page that calls notFound() after streaming starts
 * responds 200 ("soft 404"). Unknown slugs are caught here, before rendering,
 * and rewritten to a non-existent path so Next.js serves the 404 page with a
 * real 404 status.
 */
export function proxy(request: NextRequest) {
  const [, section, slug, ...rest] = request.nextUrl.pathname.split("/");
  const known = routeSlugs[section as DynamicSection] as readonly string[] | undefined;

  if (known && slug && (rest.length > 0 || !known.includes(slug))) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/products/:path+", "/services/:path+", "/case-studies/:path+", "/blog/:path+"],
};
