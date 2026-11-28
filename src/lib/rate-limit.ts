import "server-only";

/**
 * Minimal fixed-window, in-memory rate limiter.
 *
 * Good for local development and a single server instance. On serverless platforms
 * (Vercel) each instance has its own memory, so limits are per instance. For strict
 * production limits, swap this for a shared store such as Upstash Redis
 * (@upstash/ratelimit) — the call sites only use `rateLimit()`.
 */
type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.reset < now) buckets.delete(k);
  }
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, remaining: limit - 1, retryAfter: 0 };
  }
  if (b.count >= limit) {
    return { ok: false, remaining: 0, retryAfter: Math.ceil((b.reset - now) / 1000) };
  }
  b.count += 1;
  return { ok: true, remaining: limit - b.count, retryAfter: 0 };
}
