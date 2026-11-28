import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, jsonError, readJson } from "@/lib/http";
import { sendLeadToTelegram } from "@/lib/telegram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_000;

/**
 * POST /api/leads — project request from the contact form.
 * Validated with Zod, then delivered to the owner's Telegram.
 * Returns { ok: true } ONLY after Telegram confirms the message was sent.
 */
export async function POST(req: Request) {
  const ip = clientIp(req);
  const rl = rateLimit(`leads:${ip}`, 5, 10 * 60_000);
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

  // Honeypot: bots fill hidden fields. Pretend success and do nothing.
  if (typeof body.data === "object" && body.data && "website" in body.data && (body.data as { website?: unknown }).website) {
    return NextResponse.json({ ok: true });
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

  const sent = await sendLeadToTelegram(parsed.data);
  if (!sent.ok) {
    return sent.reason === "not_configured"
      ? jsonError(503, "not_configured", "Online requests are not available right now. Please contact us on Telegram or by email.")
      : jsonError(502, "send_failed", "We couldn't send your request. Please try again, or contact us on Telegram or by email.");
  }

  return NextResponse.json({ ok: true });
}
