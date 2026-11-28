import "server-only";
import { telegramConfig } from "./env";
import type { LeadInput } from "./validation";

export type NotifyResult = { ok: true } | { ok: false; reason: "not_configured" | "send_failed" };

function formatLead(l: LeadInput) {
  const lines = [
    "New request from the NEXORA AI website",
    "",
    `Name: ${l.name}`,
    `Email: ${l.email}`,
    l.company ? `Company: ${l.company}` : null,
    `Business: ${l.businessType}`,
    `Service: ${l.service}`,
    l.budget ? `Budget: ${l.budget}` : null,
    "",
    "Task:",
    l.message,
  ];
  return lines.filter((x) => x !== null).join("\n");
}

/** Sends the lead to the owner's Telegram chat. Plain text, so user input is never parsed as markup. */
export async function sendLeadToTelegram(lead: LeadInput): Promise<NotifyResult> {
  const cfg = telegramConfig();
  if (!cfg) return { ok: false, reason: "not_configured" };
  try {
    const res = await fetch(`https://api.telegram.org/bot${cfg.token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: cfg.chatId, text: formatLead(lead).slice(0, 4000), disable_web_page_preview: true }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error_code?: number } | null;
    if (!res.ok || !data?.ok) {
      // Log the status only — never the lead content or the token.
      console.error("[leads] telegram send failed, status:", data?.error_code ?? res.status);
      return { ok: false, reason: "send_failed" };
    }
    return { ok: true };
  } catch {
    console.error("[leads] telegram request error");
    return { ok: false, reason: "send_failed" };
  }
}
