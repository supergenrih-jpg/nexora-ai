"use client";

import { buttonClasses } from "@/components/ui/Button";
import { SELECT_SERVICE_EVENT } from "@/components/sections/ContactForm";

/** Preselects the service in the contact form and scrolls to it. */
export function DiscussButton({ service, children }: { service: string; children: React.ReactNode }) {
  return (
    <a
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: service }))}
      className={buttonClasses("primary", "md")}
    >
      {children}
    </a>
  );
}
