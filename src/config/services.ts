import { Blocks, Bot, BrainCircuit, Plug, ShoppingBag, Workflow, type LucideIcon } from "lucide-react";

/**
 * The six NEXORA services. Single source for the home page, navigation,
 * footer, contact form options and the assistant's knowledge.
 * No prices, client names or measured results are claimed here.
 */
export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  short: string; // one line under the title
  intro: string;
  pain: string[];
  solution: string[];
  how: { title: string; text: string }[];
  usefulFor: { who: string; what: string }[];
  video: { src: string; poster: string; label: string };
  problem: string; // button label in the customer's words
  before: string;
  after: string;
};

export const services: Service[] = [
  {
    id: "ai-chatbots",
    icon: Bot,
    title: "AI Chatbot Development",
    short: "Chatbots that answer your customers instantly, day and night.",
    intro:
      "A chatbot trained on your products, prices and policies, placed on your website, WhatsApp or Telegram. It answers questions in seconds, collects contact details and hands complex cases to your team.",
    pain: [
      "Customers write in the evening and at weekends, when nobody is there to reply.",
      "Your team answers the same ten questions every day.",
      "Slow replies send potential buyers to competitors.",
    ],
    solution: [
      "Instant answers 24/7, based on your own information.",
      "Contact details and requests captured automatically.",
      "Smooth hand-over to a person when it really matters.",
    ],
    how: [
      { title: "Teach", text: "We load your FAQ, products, prices and policies into the chatbot." },
      { title: "Connect", text: "It goes live on your website and messengers and links to your CRM or email." },
      { title: "Improve", text: "We review real conversations and keep the answers sharp." },
    ],
    usefulFor: [
      { who: "Online stores", what: "Delivery, returns and stock questions answered at any hour." },
      { who: "Clinics and salons", what: "Bookings and questions about services and opening times." },
      { who: "Real estate agencies", what: "Visitors qualified before an agent calls them back." },
      { who: "Service companies", what: "Requests collected with all the details your team needs." },
    ],
    video: { src: "/videos/chatbot.mp4", poster: "/videos/chatbot.jpg", label: "A website chatbot answering a customer at night and saving the lead" },
    problem: "Customers wait for replies",
    before: "Messages at night and on weekends go unanswered, and buyers go to competitors.",
    after: "Every customer gets an instant answer 24/7, and every lead lands in your CRM.",
  },
  {
    id: "ai-assistants",
    icon: BrainCircuit,
    title: "AI Assistant Development",
    short: "An intelligent helper for your team that knows your documents.",
    intro:
      "An internal assistant connected to your files, knowledge base and tools. Your staff ask a question in plain language and get an answer with the source, plus ready drafts of emails, offers and reports.",
    pain: [
      "People spend hours searching folders and chats for answers.",
      "Knowledge lives in a few heads, and everyone interrupts them.",
      "New employees take weeks to get up to speed.",
    ],
    solution: [
      "Answers from your own documents in seconds, with the source.",
      "Drafts of replies, proposals and summaries in your company's tone.",
      "Access rules so each role sees only what it should.",
    ],
    how: [
      { title: "Collect", text: "We connect your documents, knowledge base and the tools your team uses." },
      { title: "Configure", text: "We set the assistant's role, tone and access rights for each team." },
      { title: "Roll out", text: "Your team uses it in the browser, Slack, Teams or Telegram." },
    ],
    usefulFor: [
      { who: "Customer support", what: "Correct answers to tricky questions without asking a manager." },
      { who: "Sales teams", what: "Fast proposals and product details during a call." },
      { who: "HR and operations", what: "Policies and procedures explained on demand." },
      { who: "Agencies and consultancies", what: "Reports and briefs drafted from project files." },
    ],
    video: { src: "/videos/assistant.mp4", poster: "/videos/assistant.jpg", label: "A team assistant finding a refund policy and drafting the reply" },
    problem: "My team wastes hours searching",
    before: "Your team digs through files and chats for the same answers every day.",
    after: "Answers from your own documents in seconds, plus a ready draft reply.",
  },
  {
    id: "process-automation",
    icon: Workflow,
    title: "Business Process Automation",
    short: "Routine work runs on its own. Your team only approves.",
    intro:
      "We take a repetitive process, like orders, invoices, requests or reports, and automate it end to end: AI reads the incoming data, systems update themselves and your team gets a notification when a decision is needed.",
    pain: [
      "Data is copied by hand between email, spreadsheets and the CRM.",
      "Manual steps cause typos, delays and forgotten follow-ups.",
      "Skilled people spend their day on admin instead of real work.",
    ],
    solution: [
      "Orders, invoices and requests processed automatically.",
      "All systems kept in sync without copy and paste.",
      "Instant alerts so people only handle exceptions.",
    ],
    how: [
      { title: "Map", text: "We walk through the process with you and find the steps worth automating." },
      { title: "Build", text: "We connect your tools and add AI where data needs to be read or understood." },
      { title: "Monitor", text: "Every run is logged, and errors alert a person straight away." },
    ],
    usefulFor: [
      { who: "Wholesale and distribution", what: "Orders from email turned into CRM records and invoices." },
      { who: "Accounting teams", what: "Invoices sorted, checked and filed automatically." },
      { who: "Logistics", what: "Shipment updates sent to customers without manual work." },
      { who: "Marketing teams", what: "Leads routed and followed up the moment they arrive." },
    ],
    video: { src: "/videos/automation.mp4", poster: "/videos/automation.jpg", label: "An order email processed into a CRM record, an invoice and a Telegram alert" },
    problem: "We copy data by hand",
    before: "Orders and invoices are retyped between email, CRM and spreadsheets.",
    after: "Orders are processed automatically. Your team only approves.",
  },
  {
    id: "ai-integration",
    icon: Plug,
    title: "AI Integration",
    short: "AI inside the systems you already use. No new software to learn.",
    intro:
      "Keep your CRM, help desk, ERP or website. We add AI features directly inside them through secure APIs: automatic sorting, summaries, suggestions and smart search, working with your real data.",
    pain: [
      "Your tools store the data, but people still read and sort everything.",
      "Switching to a new platform is expensive and risky.",
      "Off-the-shelf AI tools don't talk to your systems.",
    ],
    solution: [
      "AI features added to the software your team already knows.",
      "Tickets, leads and documents sorted and summarised automatically.",
      "Your data stays in your systems, under your access rules.",
    ],
    how: [
      { title: "Audit", text: "We look at your current systems and where AI would save the most time." },
      { title: "Integrate", text: "We connect AI through APIs, step by step, without disrupting work." },
      { title: "Support", text: "We maintain the integration as your systems change." },
    ],
    usefulFor: [
      { who: "Companies with a CRM", what: "Leads enriched, scored and summarised inside the CRM." },
      { who: "Help desks", what: "Tickets tagged, prioritised and summarised on arrival." },
      { who: "Online platforms", what: "Smart search and recommendations on your existing site." },
      { who: "Internal tools", what: "AI buttons added exactly where your team needs them." },
    ],
    video: { src: "/videos/integration.mp4", poster: "/videos/integration.jpg", label: "AI added inside a help desk: tickets tagged, prioritised and summarised" },
    problem: "Our tools are full of unsorted work",
    before: "Your CRM and help desk hold the data, but people still sort everything by hand.",
    after: "AI inside your existing tools sorts, prioritises and summarises for you.",
  },
  {
    id: "ecommerce-ai",
    icon: ShoppingBag,
    title: "E-commerce AI Solutions",
    short: "AI consultants that help shoppers choose and buy.",
    intro:
      "A shopping assistant that knows your catalogue, sizes, stock and delivery rules. It asks shoppers what they need, recommends the right products, answers order questions and helps them check out.",
    pain: [
      "Shoppers can't find the right product in a big catalogue and leave.",
      "The same questions about sizes, delivery and returns flood support.",
      "Nobody is there to give advice the way a good shop assistant would.",
    ],
    solution: [
      "Personal product advice on every page, at any hour.",
      "Order status, delivery and returns answered from live data.",
      "Product descriptions and support replies drafted automatically.",
    ],
    how: [
      { title: "Sync", text: "We connect the assistant to your catalogue, stock and order data." },
      { title: "Train", text: "We teach it your brand voice, sizing rules and policies." },
      { title: "Launch", text: "It appears on your store pages and keeps learning from real questions." },
    ],
    usefulFor: [
      { who: "Fashion and footwear", what: "Size and fit advice that reduces returns." },
      { who: "Electronics", what: "Comparisons and compatibility answers before purchase." },
      { who: "Home and furniture", what: "Product matching by style, size and budget." },
      { who: "Beauty and health stores", what: "Product routines tailored to each customer." },
    ],
    video: { src: "/videos/ecommerce.mp4", poster: "/videos/ecommerce.jpg", label: "A shopping assistant recommending running shoes and adding them to the cart" },
    problem: "Shoppers leave without buying",
    before: "Visitors can't find the right product in your catalogue and leave.",
    after: "An AI consultant recommends the right product and helps them check out.",
  },
  {
    id: "custom-ai",
    icon: Blocks,
    title: "Custom AI Solutions",
    short: "A system built around your exact workflow and data.",
    intro:
      "When your problem doesn't fit any ready-made product, we design and build an AI system specifically for it: from a quick prototype that proves the idea to a production system that you fully own.",
    pain: [
      "Your workflow is unique, and no off-the-shelf tool fits it.",
      "Important checks are done manually and errors slip through.",
      "Data sits in different formats that nobody has time to process.",
    ],
    solution: [
      "An AI system designed for your specific process.",
      "Data from documents, emails and files read and checked automatically.",
      "You own the code and the data, with no vendor lock-in.",
    ],
    how: [
      { title: "Discover", text: "We study the problem, your data and what a good result looks like." },
      { title: "Prototype", text: "A working prototype in the shortest time, so you can see real value." },
      { title: "Scale", text: "We turn it into a reliable system connected to your infrastructure." },
    ],
    usefulFor: [
      { who: "Finance teams", what: "Invoice control, duplicate detection and reconciliation." },
      { who: "Legal and compliance", what: "Contracts and documents checked against your rules." },
      { who: "Manufacturing", what: "Quality reports and supplier data processed automatically." },
      { who: "Start-ups", what: "AI-powered products built from idea to launch." },
    ],
    video: { src: "/videos/custom.mp4", poster: "/videos/custom.jpg", label: "A custom invoice-control system extracting data and flagging a duplicate" },
    problem: "No ready tool fits our process",
    before: "Your workflow is unique, so off-the-shelf software never quite works.",
    after: "A custom AI system built around your process. You own it.",
  },
];

export const serviceTitles = services.map((s) => s.title);
