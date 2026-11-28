import "server-only";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { getSupabase } from "./supabase";
import { isProduction } from "./env";
import type { LeadInput } from "./validation";

export type StoredLead = { id: string; storage: "supabase" | "local-file" };
export type SaveResult = { ok: true; lead: StoredLead } | { ok: false; reason: "not_configured" | "storage_error" };

/**
 * Persists a lead.
 *  1. Supabase, when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set.
 *  2. Development only: appends to .data/leads.ndjson (git-ignored) so the flow can be tested locally.
 *  3. Production without Supabase: refuses, so the UI never claims a lead was saved when it was not.
 */
export async function saveLead(input: LeadInput): Promise<SaveResult> {
  const row = {
    name: input.name,
    email: input.email.toLowerCase(),
    company: input.company,
    business_type: input.businessType,
    service: input.service,
    message: input.message,
    consent: true,
    consent_at: new Date().toISOString(),
    source: "website",
  };

  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase.from("leads").insert(row).select("id").single();
    if (error || !data) {
      // Log the error code only, never the submitted personal data.
      console.error("[leads] supabase insert failed:", error?.code ?? "no data");
      return { ok: false, reason: "storage_error" };
    }
    return { ok: true, lead: { id: String(data.id), storage: "supabase" } };
  }

  if (!isProduction) {
    try {
      const dir = path.join(process.cwd(), ".data");
      await mkdir(dir, { recursive: true });
      const id = randomUUID();
      await appendFile(path.join(dir, "leads.ndjson"), JSON.stringify({ id, created_at: new Date().toISOString(), ...row }) + "\n");
      return { ok: true, lead: { id, storage: "local-file" } };
    } catch {
      console.error("[leads] local fallback write failed");
      return { ok: false, reason: "storage_error" };
    }
  }

  return { ok: false, reason: "not_configured" };
}

/**
 * Integration point for notifications / CRM sync after a lead is stored.
 * Intentionally a no-op until a provider is chosen (e.g. Resend for email,
 * HubSpot or Pipedrive for CRM). Must never throw into the request path.
 */
export async function afterLeadSaved(lead: StoredLead, input: LeadInput): Promise<void> {
  void lead;
  void input;
  // Example:
  // await sendEmailNotification({ to: process.env.LEADS_NOTIFY_EMAIL, lead, input });
  // await pushToCrm(input);
}
