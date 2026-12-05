import { NextResponse } from "next/server";

export async function GET(_request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const joined = path.join("/");

  if (!joined || joined.includes("..")) {
    return new NextResponse("Not found", { status: 404 });
  }

  const baseUrl = process.env.BACKEND_API_URL;
  const apiKey = process.env.BACKEND_API_KEY;
  if (!baseUrl || !apiKey) {
    return new NextResponse("Unavailable", { status: 503 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(new URL(`/api/v1/shop/media/${joined}`, baseUrl), {
      headers: { Authorization: `Bearer ${apiKey}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return new NextResponse("Upstream error", { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    return new NextResponse("Not found", { status: upstream.status === 404 ? 404 : 502 });
  }

  return new NextResponse(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "application/octet-stream",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
