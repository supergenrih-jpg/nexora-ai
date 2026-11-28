/**
 * Public site configuration.
 * NEXORA AI is a demonstration brand: a showcase of AI solutions for business built by AI Studio.
 */
export const builtBy = {
  name: "AI Studio",
  url: "https://aistudio-saas.com",
} as const;

export const siteConfig = {
  name: "NEXORA AI",
  shortName: "Nexora",
  tagline: "Automate complexity. Scale exponentially.",
  description:
    "A live demonstration of AI solutions for business: intelligent assistants, workflow automation and custom AI systems, built by AI Studio.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const navLinks = [
  { label: "Solutions", href: "/#features" },
  { label: "Showcase", href: "/#showcase" },
] as const;

export const resourceLinks = [
  { label: "Interactive demo", href: "/demo", description: "Run the Nexora Core workflow" },
  { label: "Solutions in detail", href: "/services", description: "What can be built and why it pays off" },
  { label: "Lead form demo", href: "/contact", description: "See a validated lead capture flow" },
  { label: "All capabilities", href: "/features", description: "Six building blocks for business AI" },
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
