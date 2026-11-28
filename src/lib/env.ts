import "server-only";
import { z } from "zod";

/**
 * Server-side environment access. Everything here is read on the server only.
 * Missing optional integrations are reported as "not configured" rather than throwing,
 * so the site still renders and each feature can show an honest status.
 */
const schema = z.object({
  OPENAI_API_KEY: z.string().min(1).optional(),
  OPENAI_MODEL: z.string().min(1).optional(),
  SUPABASE_URL: z.url().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

const blankToUndefined = (v: string | undefined) => (v && v.trim() !== "" ? v.trim() : undefined);

const parsed = schema.safeParse({
  OPENAI_API_KEY: blankToUndefined(process.env.OPENAI_API_KEY),
  OPENAI_MODEL: blankToUndefined(process.env.OPENAI_MODEL),
  SUPABASE_URL: blankToUndefined(process.env.SUPABASE_URL),
  SUPABASE_SERVICE_ROLE_KEY: blankToUndefined(process.env.SUPABASE_SERVICE_ROLE_KEY),
  NODE_ENV: process.env.NODE_ENV,
});

if (!parsed.success) {
  // Report which variables are malformed, never their values.
  console.error(
    "[env] Invalid environment variables:",
    parsed.error.issues.map((i) => i.path.join(".")).join(", "),
  );
}

export const env = parsed.success ? parsed.data : { NODE_ENV: "production" as const };

export const isProduction = env.NODE_ENV === "production";

export function openAIConfig() {
  const apiKey = "OPENAI_API_KEY" in env ? env.OPENAI_API_KEY : undefined;
  const model = "OPENAI_MODEL" in env ? env.OPENAI_MODEL : undefined;
  if (!apiKey || !model) return null;
  return { apiKey, model };
}

export function supabaseConfig() {
  const url = "SUPABASE_URL" in env ? env.SUPABASE_URL : undefined;
  const key = "SUPABASE_SERVICE_ROLE_KEY" in env ? env.SUPABASE_SERVICE_ROLE_KEY : undefined;
  if (!url || !key) return null;
  return { url, key };
}
