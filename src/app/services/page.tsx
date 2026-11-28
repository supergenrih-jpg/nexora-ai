import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { buttonClasses } from "@/components/ui/Button";
import { builtBy } from "@/config/site";
import { offerings } from "@/config/content";

export const metadata: Metadata = {
  title: "Solutions",
  description: "AI chatbot development, AI assistants, business process automation, AI integration, e-commerce AI and custom AI solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Solutions in detail">
        What can be built, what it changes for a business, and where it usually starts.
      </PageHeader>

      <div className="nx-container pb-[var(--nx-section-y)]">
        <div className="space-y-6">
          {offerings.map((o) => {
            const Icon = o.icon;
            return (
              <section
                key={o.id}
                id={o.id}
                aria-labelledby={`${o.id}-title`}
                className="nx-glass grid gap-8 rounded-[var(--nx-r-lg)] p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-10"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line text-cyan">
                    <Icon size={21} />
                  </span>
                  <h2 id={`${o.id}-title`} className="mt-5 text-[clamp(1.6rem,3vw,2.1rem)] font-semibold">
                    {o.service.title}
                  </h2>
                  <p className="mt-3 max-w-[48ch] text-muted">{o.service.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {o.service.examples.map((e) => (
                      <li key={e} className="rounded-md border border-line px-2.5 py-1 text-[0.8rem] text-muted">
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col md:border-l md:border-line md:pl-10">
                  <h3 className="font-display text-[0.95rem] font-medium text-text">Business value</h3>
                  <ul className="mt-4 flex-1 space-y-3">
                    {o.service.value.map((v) => (
                      <li key={v} className="flex gap-2.5 text-muted">
                        <Check size={18} className="mt-0.5 shrink-0 text-cyan" />
                        {v}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={builtBy.url}
                    target="_blank"
                    rel="noopener"
                    className={buttonClasses("outline", "md", "mt-8 self-start")}
                  >
                    Order this from {builtBy.name}
                  </a>
                </div>
              </section>
            );
          })}
        </div>
        <p className="mt-10 text-center text-[0.9rem] text-faint">
          NEXORA is a demonstration project. Each of these solutions is built to order by {builtBy.name}, scoped to the budget you have.
        </p>
      </div>
    </>
  );
}
