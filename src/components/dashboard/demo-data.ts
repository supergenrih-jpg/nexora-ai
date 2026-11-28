/**
 * DEMONSTRATION DATA ONLY.
 * These numbers are illustrative samples for the interactive product demo.
 * They do not represent real customers or measured business results.
 */
export type StageId = "ingest" | "analyze" | "decide" | "execute";

export type Stage = {
  id: StageId;
  title: string;
  subtitle: string;
  log: string[];
};

export const stages: Stage[] = [
  {
    id: "ingest",
    title: "Data Ingestion",
    subtitle: "Orders, inbox, CRM",
    log: [
      "Connected to sample CRM export",
      "Pulled 1,240 sample records from orders and support inbox",
      "Normalized fields and removed 37 duplicates",
    ],
  },
  {
    id: "analyze",
    title: "Cognitive Analysis",
    subtitle: "Intent and sentiment",
    log: [
      "Classified messages by intent: order status, refund, pre-sale question",
      "Flagged 18 conversations with negative sentiment",
    ],
  },
  {
    id: "decide",
    title: "Decision & Forecasting",
    subtitle: "Priorities and demand",
    log: [
      "Ranked open requests by urgency and order value",
      "Projected next-week demand for top 5 sample products",
    ],
  },
  {
    id: "execute",
    title: "Automated Execution",
    subtitle: "Replies, tasks, updates",
    log: [
      "Drafted 64 replies for human approval",
      "Created 9 follow-up tasks in the sample CRM",
      "Workflow complete. Nothing was sent to real customers.",
    ],
  },
];

export const ingestSeries = [12, 18, 15, 22, 30, 26, 34, 40, 37, 45, 52, 48];
export const forecastSeries = [22, 26, 24, 31, 29, 36, 41, 39, 46, 50, 55, 58];
export const intentSplit = [
  { label: "Order status", value: 46, color: "var(--nx-cyan)" },
  { label: "Pre-sale", value: 31, color: "var(--nx-blue)" },
  { label: "Refunds", value: 23, color: "var(--nx-magenta)" },
];

export const weeklyRequests = [
  { day: "Mon", handled: 142, escalated: 18 },
  { day: "Tue", handled: 168, escalated: 21 },
  { day: "Wed", handled: 155, escalated: 15 },
  { day: "Thu", handled: 181, escalated: 24 },
  { day: "Fri", handled: 204, escalated: 19 },
  { day: "Sat", handled: 120, escalated: 9 },
  { day: "Sun", handled: 96, escalated: 7 },
];

export const optimizations = [
  {
    title: "Auto-answer order status questions",
    detail: "Largest intent group in the sample. Can be answered from order data without an agent.",
    effort: "Low effort",
  },
  {
    title: "Route refund requests to one queue",
    detail: "Refund messages arrive through three channels in the sample. One queue removes hand-offs.",
    effort: "Medium effort",
  },
  {
    title: "Pre-sale assistant on product pages",
    detail: "Pre-sale questions cluster around sizing and delivery. A product-aware assistant can answer them.",
    effort: "Medium effort",
  },
];
