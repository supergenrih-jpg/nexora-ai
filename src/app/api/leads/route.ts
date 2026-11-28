import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, jsonError, readJson } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_000;

/**
 * POST /api/leads — DEMONSTRATION endpoint.
 * Validates a lead exactly as a production endpoint would, then discards it.
 * Nothing is stored, logged or forwarded. In a client project, persistence
 * (database / CRM) and notifications (email / Telegram) plug in where marked below.
 */
export async function POST(req: Request) {
  const ip = clientIp(req);
  const rl = rateLimit(`leads:${ip}`, 10, 10 * 60_000);
  if (!rl.ok) {
    return jsonError(429, "rate_limited", "Too many requests. Please try again in a few minutes.", {
      "Retry-After": String(rl.retryAfter),
    });
  }

  const body = await readJson(req, MAX_BODY_BYTES);
  if (!body.ok) {
    return body.reason === "too_large"
      ? jsonError(413, "too_large", "The request is too large.")
      : jsonError(400, "malformed", "Malformed request.");
  }

  // Honeypot: bots fill hidden fields. Respond like success and do nothing.
  if (typeof body.data === "object" && body.data && "website" in body.data && (body.data as { website?: unknown }).website) {
    return NextResponse.json({ ok: true, demo: true });
  }

  const parsed = leadSchema.safeParse(body.data);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, error: { code: "invalid", message: "Please check the highlighted fields.", fields: fieldErrors } },
      { status: 400 },
    );
  }

  // Client-project integration point:
  //   await saveToDatabase(parsed.data);
  //   await notifyTeam(parsed.data);
  // In this demo the validated data is intentionally discarded.

  return NextResponse.json({ ok: true, demo: true });
}
