import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { supabaseConfig } from "./env";

let client: SupabaseClient | null = null;

/** Server-only Supabase client using the service role key. Null when not configured. */
export function getSupabase() {
  const cfg = supabaseConfig();
  if (!cfg) return null;
  if (!client) {
    client = createClient(cfg.url, cfg.key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
