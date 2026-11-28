import "server-only";
import { NextResponse } from "next/server";

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}

export function jsonError(status: number, code: string, message: string, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, error: { code, message } }, { status, headers });
}

/** Reads a JSON body with a hard byte limit. Returns null on oversize or malformed JSON. */
export async function readJson(req: Request, maxBytes: number): Promise<{ ok: true; data: unknown } | { ok: false; reason: "too_large" | "malformed" }> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > maxBytes) return { ok: false, reason: "too_large" };
  const text = await req.text();
  if (new TextEncoder().encode(text).length > maxBytes) return { ok: false, reason: "too_large" };
  try {
    return { ok: true, data: JSON.parse(text) };
  } catch {
    return { ok: false, reason: "malformed" };
  }
}
