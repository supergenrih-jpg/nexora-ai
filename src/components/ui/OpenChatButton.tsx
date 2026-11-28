"use client";

import type { ReactNode } from "react";
import { MessageSquare } from "lucide-react";
import { buttonClasses } from "./Button";

/** Opens the floating NEXORA AI Assistant (ChatWidget listens for this event). */
export function openChat() {
  window.dispatchEvent(new Event("nexora:open-chat"));
}

export function OpenChatButton({
  children = "Talk to the AI Assistant",
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: {
  children?: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        openChat();
      }}
      className={buttonClasses(variant, size, className)}
    >
      <MessageSquare size={size === "sm" ? 15 : 17} />
      {children}
    </button>
  );
}
