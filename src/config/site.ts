/** Public site configuration. Contact details here are shown on the website. */
export const builtBy = {
  name: "AI Studio",
  url: "https://aistudio-saas.com",
} as const;

export const siteConfig = {
  name: "NEXORA AI",
  shortName: "Nexora",
  tagline: "Automate complexity. Scale exponentially.",
  description:
    "AI chatbots, intelligent assistants, business process automation, AI integration, e-commerce AI and custom AI solutions for small and medium-sized businesses. 100% remote, built to fit your budget.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    email: "hello.aistudiodeveloper@gmail.com",
    // Telegram username without @ (same as the AI Studio portfolio).
    telegram: "AiDeveloperStudio",
  },
} as const;

export const navLinks = [
  { label: "How we work", href: "/#process" },
  { label: "Contact", href: "/#contact" },
] as const;

export const serviceOptions = [
  "AI Chatbot Development",
  "AI Assistant Development",
  "Business Process Automation",
  "AI Integration",
  "E-commerce AI Solutions",
  "Custom AI Solutions",
  "Not sure yet",
] as const;

export const businessTypes = [
  "Online store",
  "Professional services",
  "Retail",
  "Hospitality and restaurants",
  "Healthcare and beauty",
  "Real estate",
  "Education",
  "Manufacturing and logistics",
  "Tech / start-up",
  "Other",
] as const;
