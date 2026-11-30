type RateLimitResult = {
  success: boolean;
  remaining: number;
  /** Seconds until the next request is allowed (0 when allowed). */
  retryAfter: number;
};

type RateLimiterOptions = {
  limit: number;
  windowMs: number;
  /** Upper bound on tracked keys, to cap memory use under attack. */
  maxKeys?: number;
};

/**
 * In-memory sliding-window rate limiter.
 *
 * Suitable for a single Next.js instance (our single-container VPS setup).
 * Cloudflare rate limiting rules provide the first line of defence; if the app
 * is ever scaled horizontally, swap this for a shared store such as Redis.
 */
export function createRateLimiter({ limit, windowMs, maxKeys = 10_000 }: RateLimiterOptions) {
  const hits = new Map<string, number[]>();

  function prune(now: number) {
    for (const [key, timestamps] of hits) {
      const recent = timestamps.filter((t) => now - t < windowMs);
      if (recent.length === 0) hits.delete(key);
      else hits.set(key, recent);
    }
  }

  return {
    check(key: string, now: number = Date.now()): RateLimitResult {
      if (hits.size > maxKeys) prune(now);

      const timestamps = (hits.get(key) ?? []).filter((t) => now - t < windowMs);

      if (timestamps.length >= limit) {
        hits.set(key, timestamps);
        const retryAfter = Math.ceil((timestamps[0] + windowMs - now) / 1000);
        return { success: false, remaining: 0, retryAfter: Math.max(retryAfter, 1) };
      }

      timestamps.push(now);
      hits.set(key, timestamps);
      return { success: true, remaining: limit - timestamps.length, retryAfter: 0 };
    },
    reset() {
      hits.clear();
    },
  };
}

/** Best-effort client IP behind Cloudflare and Nginx. */
export function getClientIp(headers: Headers): string {
  return (
    headers.get("cf-connecting-ip") ??
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}
