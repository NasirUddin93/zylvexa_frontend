import "server-only";

/** Payload accepted by the Laravel API: POST /api/v1/inquiries (zylvexa_backend). */
export type BackendInquiry = {
  type: "contact" | "quote";
  name: string;
  email: string;
  company?: string;
  phone?: string;
  country?: string;
  subject?: string;
  message: string;
  interest?: string;
  budget?: string;
  timeline?: string;
  consent: true;
  meta?: { ip?: string; user_agent?: string };
};

export type ForwardResult =
  | { ok: true; reference?: string }
  | { ok: false; reason: "not_configured" | "unavailable" | "rejected" }
  | { ok: false; reason: "invalid"; fieldErrors: Record<string, string[]> };

const TIMEOUT_MS = 8_000;

/**
 * Forwards a validated inquiry to the Laravel backend, which stores it, shows it
 * in the admin dashboard and emails the team. The request is server-to-server:
 * the API key never reaches the browser and the backend API is not public.
 *
 * Without BACKEND_API_URL in development, the submission is accepted but not
 * stored, so the site can be worked on without running the backend.
 */
export async function forwardInquiry(inquiry: BackendInquiry): Promise<ForwardResult> {
  const baseUrl = process.env.BACKEND_API_URL;
  const apiKey = process.env.BACKEND_API_KEY;

  if (!baseUrl || !apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[backend] BACKEND_API_URL / BACKEND_API_KEY not set — inquiry not stored (dev only).");
      return { ok: true };
    }
    console.error("[backend] Inquiry backend is not configured.");
    return { ok: false, reason: "not_configured" };
  }

  let response: Response;
  try {
    response = await fetch(new URL("/api/v1/inquiries", baseUrl), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(inquiry),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    console.error("[backend] Request failed", { name: error instanceof Error ? error.name : "unknown" });
    return { ok: false, reason: "unavailable" };
  }

  if (response.status === 201) {
    const body = (await response.json().catch(() => null)) as { data?: { reference?: string } } | null;
    return { ok: true, reference: body?.data?.reference };
  }

  if (response.status === 422) {
    const body = (await response.json().catch(() => null)) as { errors?: Record<string, string[]> } | null;
    return { ok: false, reason: "invalid", fieldErrors: body?.errors ?? {} };
  }

  // Log the status only — never the submitted data.
  console.error("[backend] Unexpected response", { status: response.status });
  return { ok: false, reason: response.status === 401 || response.status === 403 ? "rejected" : "unavailable" };
}
