/**
 * Public site configuration.
 *
 * Contact details below are PLACEHOLDERS. Replace them with real values
 * before going live. Anything marked `null` is hidden in the UI until set.
 */
export const siteConfig = {
  name: "NEXORA AI",
  shortName: "Nexora",
  tagline: "Automate complexity. Scale exponentially.",
  description:
    "Intelligent AI assistants, automation systems and custom AI solutions that help businesses operate smarter, serve customers better and grow faster.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  contact: {
    // PLACEHOLDER — replace with a real inbox before launch.
    email: "hello@your-domain.example",
    // PLACEHOLDER — set a real phone number or leave null to hide it.
    phone: null as string | null,
    // PLACEHOLDER — set a real location or leave null to hide it.
    location: null as string | null,
  },

  // PLACEHOLDER — add real profile URLs. Empty entries are not rendered.
  social: [] as { label: string; href: string }[],

  legalEntity: "NEXORA AI",
} as const;

export const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
] as const;

export const resourceLinks = [
  { label: "Interactive demo", href: "/demo", description: "Run the Nexora Core workflow" },
  { label: "Services", href: "/services", description: "What we build and why it pays off" },
  { label: "All features", href: "/features", description: "Capabilities in detail" },
  { label: "Contact", href: "/contact", description: "Request a consultation" },
] as const;

export const serviceOptions = [
  "AI chatbot",
  "AI business assistant",
  "Workflow automation",
  "AI integration",
  "E-commerce AI",
  "Custom AI solution",
  "Not sure yet",
] as const;

export const businessTypes = [
  "E-commerce",
  "Professional services",
  "Retail",
  "Hospitality",
  "Healthcare",
  "Real estate",
  "Education",
  "SaaS / Tech",
  "Other",
] as const;
