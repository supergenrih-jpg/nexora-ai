import { Blocks, Bot, BrainCircuit, Plug, ShoppingBag, Workflow, type LucideIcon } from "lucide-react";

/**
 * Marketing content shared by the home page and the detail pages.
 * No prices, client names, testimonials or measured results are stated here on purpose.
 */
export type Offering = {
  id: string;
  icon: LucideIcon;
  feature: { title: string; text: string };
  service: {
    title: string;
    summary: string;
    value: string[];
    examples: string[];
    formOption: string;
  };
};

export const offerings: Offering[] = [
  {
    id: "chatbots",
    icon: Bot,
    feature: {
      title: "Intelligent AI Chatbots",
      text: "Website and messaging chatbots that answer questions, qualify leads and hand over to your team when a human is needed.",
    },
    service: {
      title: "AI chatbot development",
      summary:
        "A chatbot trained on your products, policies and tone of voice, placed where your customers already ask questions.",
      value: [
        "Customers get answers outside office hours",
        "Your team stops repeating the same replies",
        "Every conversation can end with a captured lead or a clear next step",
      ],
      examples: ["Website chat", "WhatsApp or Telegram", "Lead qualification", "FAQ and policy answers"],
      formOption: "AI chatbot",
    },
  },
  {
    id: "assistants",
    icon: BrainCircuit,
    feature: {
      title: "AI Business Assistants",
      text: "Internal assistants that find information in your documents, draft replies and reports, and answer routine team questions.",
    },
    service: {
      title: "AI assistant development",
      summary: "An assistant for your staff that knows your documents, processes and data, with access limited to what each role needs.",
      value: [
        "Less time searching for documents and answers",
        "Faster first drafts of emails, proposals and reports",
        "New team members get up to speed with fewer interruptions",
      ],
      examples: ["Knowledge base Q&A", "Proposal drafting", "Meeting summaries", "Internal help desk"],
      formOption: "AI business assistant",
    },
  },
  {
    id: "automation",
    icon: Workflow,
    feature: {
      title: "Workflow Automation",
      text: "Repetitive work like data entry, follow-ups, routing and reporting handled automatically across your tools.",
    },
    service: {
      title: "Business process automation",
      summary: "We map a process end to end, remove manual steps and connect the tools involved, with people approving where it matters.",
      value: [
        "Fewer copy-paste errors between systems",
        "Requests reach the right person without manual sorting",
        "Reports assemble themselves on a schedule",
      ],
      examples: ["Order and invoice processing", "Lead routing", "Follow-up sequences", "Scheduled reporting"],
      formOption: "Workflow automation",
    },
  },
  {
    id: "integration",
    icon: Plug,
    feature: {
      title: "AI Integration",
      text: "AI capabilities added to the systems you already use, from CRM and help desk to internal tools, through secure APIs.",
    },
    service: {
      title: "Integration of AI into existing systems",
      summary: "Keep the software your team knows. We add AI features inside it instead of asking everyone to switch tools.",
      value: [
        "No migration to a new platform",
        "AI works with your real data, under your access rules",
        "Features can be rolled out step by step",
      ],
      examples: ["CRM enrichment", "Ticket triage in your help desk", "Document classification", "Custom API endpoints"],
      formOption: "AI integration",
    },
  },
  {
    id: "ecommerce",
    icon: ShoppingBag,
    feature: {
      title: "E-commerce AI",
      text: "Product-aware shopping assistants, order-status automation and support triage built for online stores.",
    },
    service: {
      title: "E-commerce AI consultants",
      summary: "A shopping assistant that knows your catalogue, sizes, stock and delivery rules, plus automation behind the scenes.",
      value: [
        "Shoppers get product advice before they leave the page",
        "Order status questions answered from live order data",
        "Support requests sorted by urgency before an agent sees them",
      ],
      examples: ["Product recommendations", "Order tracking answers", "Returns triage", "Product description drafts"],
      formOption: "E-commerce AI",
    },
  },
  {
    id: "custom",
    icon: Blocks,
    feature: {
      title: "Custom AI Solutions",
      text: "Bespoke systems designed around one specific workflow, data set or idea that off-the-shelf tools do not cover.",
    },
    service: {
      title: "Custom AI solutions",
      summary: "When the problem is specific to your business, we design and build a system for it, from prototype to production.",
      value: [
        "Built around how your business actually works",
        "You own the solution and its data",
        "Starts with a small prototype to prove the idea",
      ],
      examples: ["Document processing pipelines", "Forecasting tools", "Internal dashboards", "AI-powered products"],
      formOption: "Custom AI solution",
    },
  },
];

export const pricingTiers = [
  {
    name: "Custom AI Solutions",
    description: "For a specific product or system built from scratch around your workflow and data.",
    includes: ["Discovery and technical design", "Prototype before full build", "Production deployment", "Handover and documentation"],
    cta: "Discuss a custom build",
    service: "Custom AI solution",
    featured: false,
  },
  {
    name: "Tailored Business Automation",
    description: "For chatbots, assistants and automations that plug into the tools you already use.",
    includes: ["Process mapping", "Chatbot or assistant setup", "Integrations with your tools", "Monitoring and improvements"],
    cta: "Plan your automation",
    service: "Workflow automation",
    featured: true,
  },
  {
    name: "Request a Consultation",
    description: "Not sure where to start? We review your processes and point out what is worth automating first.",
    includes: ["Free first conversation", "Review of current tools", "Prioritised list of opportunities", "No obligation"],
    cta: "Book a free consultation",
    service: "Not sure yet",
    featured: false,
  },
] as const;
