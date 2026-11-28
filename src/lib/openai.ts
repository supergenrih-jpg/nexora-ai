import "server-only";
import OpenAI from "openai";
import { openAIConfig } from "./env";

let client: OpenAI | null = null;

/** Returns a configured client + model, or null if the assistant is not configured. */
export function getOpenAI() {
  const cfg = openAIConfig();
  if (!cfg) return null;
  if (!client) client = new OpenAI({ apiKey: cfg.apiKey, maxRetries: 1, timeout: 45_000 });
  return { client, model: cfg.model };
}
