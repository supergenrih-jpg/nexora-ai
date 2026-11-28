import { z } from "zod";

/* ---------------- chat ---------------- */
export const CHAT_MAX_MESSAGE_CHARS = 1000;
export const CHAT_MAX_MESSAGES = 20;

export const chatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1, "Message is empty").max(CHAT_MAX_MESSAGE_CHARS * 2),
      }),
    )
    .min(1)
    .max(CHAT_MAX_MESSAGES, "This conversation is too long. Start a new chat.")
    .refine((m) => m[m.length - 1].role === "user", "Last message must be from the user")
    .refine(
      (m) => m.filter((x) => x.role === "user").every((x) => x.content.length <= CHAT_MAX_MESSAGE_CHARS),
      `Messages are limited to ${CHAT_MAX_MESSAGE_CHARS} characters`,
    ),
});

export type ChatMessage = z.infer<typeof chatRequestSchema>["messages"][number];
