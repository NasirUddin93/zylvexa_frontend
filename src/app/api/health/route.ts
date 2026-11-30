import { connection } from "next/server";

/**
 * Liveness endpoint for Docker/Nginx/CI health checks.
 * `connection()` opts out of prerendering so every request is served live.
 */
export async function GET() {
  await connection();
  return Response.json(
    {
      status: "ok",
      version: process.env.APP_VERSION ?? "dev",
      uptime: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
