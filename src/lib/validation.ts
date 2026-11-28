import { z } from "zod";
import { businessTypes, serviceOptions } from "@/config/site";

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

/* ---------------- leads ---------------- */
export const leadSchema = z.object({
  name: z.string("Please enter your name").trim().min(2, "Please enter your name").max(100),
  email: z.email("Please enter a valid business email").trim().max(200),
  company: z.string("Please enter your company name").trim().min(1, "Please enter your company name").max(150),
  businessType: z.enum(businessTypes, "Please choose a business type"),
  service: z.enum(serviceOptions, "Please choose a service"),
  message: z
    .string("Please describe the challenge")
    .trim()
    .min(20, "Please describe the challenge in at least 20 characters")
    .max(3000, "Please keep the description under 3000 characters"),
  consent: z.literal(true, "Please accept the privacy policy to continue"),
  // honeypot — must stay empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;
