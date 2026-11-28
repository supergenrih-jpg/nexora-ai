import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { WorkflowDashboard } from "@/components/dashboard/WorkflowDashboard";
import { buttonClasses } from "@/components/ui/Button";
import { builtBy } from "@/config/site";

export const metadata: Metadata = {
  title: "Interactive demo",
  description: "Run the Nexora Core workflow demo: data ingestion, cognitive analysis, decision and forecasting, automated execution.",
};

const explain = [
  { title: "Data Ingestion", text: "Pulls records from the places your business already keeps them, such as orders, an inbox or a CRM." },
  { title: "Cognitive Analysis", text: "Reads each item and works out what it is about: the intent, the sentiment, the urgency." },
  { title: "Decision & Forecasting", text: "Ranks what needs attention first and projects what is likely to come next." },
  { title: "Automated Execution", text: "Drafts replies, creates tasks and updates records, with a person approving where it matters." },
];

export default function DemoPage() {
  return (
    <>
      <PageHeader title="Nexora Core, step by step">
        Press Run Demo to watch a sample dataset move through the four stages of an automated workflow. All figures
        are demonstration data.
      </PageHeader>
      <div className="nx-container">
        <WorkflowDashboard />
      </div>
      <section aria-labelledby="demo-explain" className="nx-container py-[var(--nx-section-y)]">
        <h2 id="demo-explain" className="text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold">What each stage does</h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--nx-r-lg)] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {explain.map((e, i) => (
            <li key={e.title} className="bg-[#04060c] p-6">
              <span className="font-display text-sm text-cyan">Stage {i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{e.title}</h3>
              <p className="mt-2 text-[0.92rem] text-muted">{e.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex justify-center">
          <a href={builtBy.url} target="_blank" rel="noopener" className={buttonClasses("primary", "lg")}>
            Get this built for your business
          </a>
        </div>
      </section>
    </>
  );
}
