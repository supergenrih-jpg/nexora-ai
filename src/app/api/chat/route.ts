import type { Stream } from "openai/streaming";
import type { ResponseStreamEvent } from "openai/resources/responses/responses";
import { getOpenAI } from "@/lib/openai";
import { ASSISTANT_INSTRUCTIONS } from "@/lib/assistant-prompt";
import { chatRequestSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, jsonError, readJson } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 48_000;

/**
 * POST /api/chat
 * Body: { messages: { role: "user" | "assistant"; content: string }[] }
 * Response: NDJSON stream of events
 *   {"type":"delta","text":"..."}   incremental text
 *   {"type":"done"}                  finished
 *   {"type":"error","message":"..."} failed mid-stream
 * Non-stream errors are returned as JSON { ok:false, error:{ code, message } }.
 */
export async function POST(req: Request) {
  const ip = clientIp(req);
  const burst = rateLimit(`chat:burst:${ip}`, 8, 60_000);
  const daily = rateLimit(`chat:day:${ip}`, 120, 24 * 60 * 60_000);
  if (!burst.ok || !daily.ok) {
    const retry = Math.max(burst.retryAfter, daily.retryAfter);
    return jsonError(429, "rate_limited", "Too many messages. Please wait a moment and try again.", {
      "Retry-After": String(retry),
    });
  }

  const ai = getOpenAI();
  if (!ai) {
    return jsonError(
      503,
      "not_configured",
      "AI assistant is not configured. Set OPENAI_API_KEY and OPENAI_MODEL on the server to enable it.",
    );
  }

  const body = await readJson(req, MAX_BODY_BYTES);
  if (!body.ok) {
    return body.reason === "too_large"
      ? jsonError(413, "too_large", "The conversation is too long. Start a new chat.")
      : jsonError(400, "malformed", "Malformed request.");
  }

  const parsed = chatRequestSchema.safeParse(body.data);
  if (!parsed.success) {
    return jsonError(400, "invalid", parsed.error.issues[0]?.message ?? "Invalid request.");
  }

  const encoder = new TextEncoder();
  const send = (controller: ReadableStreamDefaultController, obj: unknown) =>
    controller.enqueue(encoder.encode(JSON.stringify(obj) + "\n"));

  let upstream: Stream<ResponseStreamEvent>;
  try {
    upstream = await ai.client.responses.create(
      {
        model: ai.model,
        instructions: ASSISTANT_INSTRUCTIONS,
        input: parsed.data.messages.map((m) => ({ role: m.role, content: m.content })),
        max_output_tokens: 600,
        store: false,
        stream: true,
      },
      { signal: req.signal },
    );
  } catch (err) {
    return upstreamError(err);
  }

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of upstream) {
          if (event.type === "response.output_text.delta") {
            send(controller, { type: "delta", text: event.delta });
          } else if (event.type === "response.failed" || event.type === "error") {
            send(controller, { type: "error", message: "The assistant could not finish this reply. Please try again." });
            controller.close();
            return;
          }
        }
        send(controller, { type: "done" });
      } catch (err) {
        if (!req.signal.aborted) {
          console.error("[chat] stream error:", err instanceof Error ? err.name : "unknown");
          send(controller, { type: "error", message: "Connection to the assistant was interrupted. Please try again." });
        }
      } finally {
        try {
          controller.close();
        } catch {
          /* already closed */
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}

function upstreamError(err: unknown) {
  const status = typeof err === "object" && err && "status" in err ? Number((err as { status: unknown }).status) : 0;
  // Log status only — never request content or keys.
  console.error("[chat] upstream error, status:", status || "network");
  if (status === 401 || status === 403)
    return jsonError(503, "not_configured", "AI assistant is not configured correctly (authentication failed).");
  if (status === 404 || status === 400)
    return jsonError(503, "model_unavailable", "AI assistant model is unavailable. Check OPENAI_MODEL on the server.");
  if (status === 429) return jsonError(503, "busy", "The assistant is busy right now. Please try again shortly.");
  return jsonError(502, "upstream", "The assistant is temporarily unavailable. Please try again.");
}
