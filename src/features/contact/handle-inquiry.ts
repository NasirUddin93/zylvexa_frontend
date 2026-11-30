import "server-only";
import type { z } from "zod";
import { type BackendInquiry, forwardInquiry } from "@/lib/backend";
import { createRateLimiter, getClientIp } from "@/lib/rate-limit";
import { antiSpamSchema } from "@/lib/schemas/inquiry";

const MAX_BODY_BYTES = 20_000;
/** Submissions faster than this after the form rendered are treated as bots. */
const MIN_FILL_TIME_MS = 2_500;

// 5 submissions per IP per 10 minutes, shared across inquiry endpoints.
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

type ErrorBody = { ok: false; error: string; fieldErrors?: Record<string, string[]> };
type SuccessBody = { ok: true; reference?: string };

function json(body: SuccessBody | ErrorBody, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients; still rate limited and validated.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * Shared pipeline for inquiry endpoints:
 * origin check → rate limit → size limit → JSON parse → spam checks → Zod validation → Laravel backend.
 *
 * `toBackend` maps the validated form data to the backend payload; `fieldMap`
 * renames backend validation keys back to form field names (e.g. message → details).
 */
export async function handleInquiry<S extends z.ZodType>(
  request: Request,
  schema: S,
  toBackend: (data: z.infer<S>) => Omit<BackendInquiry, "meta" | "consent">,
  fieldMap: Record<string, string> = {},
): Promise<Response> {
  if (!isSameOrigin(request)) {
    return json({ ok: false, error: "Forbidden" }, 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "Unsupported content type" }, 415);
  }

  const rate = limiter.check(getClientIp(request.headers));
  if (!rate.success) {
    return json({ ok: false, error: "Too many requests. Please try again later." }, 429, {
      "Retry-After": String(rate.retryAfter),
    });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request too large" }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  // Spam traps: pretend success so bots get no signal.
  const spam = antiSpamSchema.safeParse(payload);
  if (spam.success) {
    const { hp, startedAt } = spam.data;
    const tooFast = typeof startedAt === "number" && Date.now() - startedAt < MIN_FILL_TIME_MS;
    if ((hp && hp.length > 0) || tooFast) {
      return json({ ok: true }, 200);
    }
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "form";
      (fieldErrors[key] ??= []).push(issue.message);
    }
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, 422);
  }

  const result = await forwardInquiry({
    ...toBackend(parsed.data),
    consent: true,
    meta: {
      ip: getClientIp(request.headers) === "unknown" ? undefined : getClientIp(request.headers),
      user_agent: request.headers.get("user-agent")?.slice(0, 500) ?? undefined,
    },
  });

  if (result.ok) {
    return json({ ok: true, reference: result.reference }, 200);
  }

  if (result.reason === "invalid") {
    const fieldErrors: Record<string, string[]> = {};
    for (const [key, messages] of Object.entries(result.fieldErrors)) {
      fieldErrors[fieldMap[key] ?? key] = messages;
    }
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, 422);
  }

  return json({ ok: false, error: "We couldn't send your message right now. Please email us directly." }, 502);
}
