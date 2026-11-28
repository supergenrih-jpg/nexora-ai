import Link from "next/link";
import { ClipboardCheck, MessageSquare, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OpenChatButton } from "@/components/ui/OpenChatButton";

const items = [
  {
    icon: Workflow,
    title: "Workflow automation dashboard",
    shows: "How a business process runs from incoming data to finished actions, with every stage visible.",
    built: "Interactive React dashboard with a staged state machine, live progress, charts and a run log.",
    action: { type: "link" as const, label: "Run the workflow demo", href: "/#demo" },
  },
  {
    icon: MessageSquare,
    title: "AI business assistant",
    shows: "A consultant-style assistant that asks about the business, explains options and suggests next steps.",
    built: "OpenAI Responses API behind a secure server endpoint, streamed replies, input limits and rate limiting.",
    action: { type: "chat" as const, label: "Talk to the assistant" },
  },
  {
    icon: ClipboardCheck,
    title: "Lead capture flow",
    shows: "A qualification form that collects the details a sales team needs, with consent and spam protection.",
    built: "Client and server validation with Zod, honeypot field, consent checkbox. In this demo nothing is stored.",
    action: { type: "link" as const, label: "Try the form", href: "/#lead-demo" },
  },
];

export function Showcase() {
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="py-[var(--nx-section-y)]">
      <div className="nx-container">
        <SectionHeading id="showcase-title" title="What this demo shows">
          NEXORA is not a product you subscribe to. It is a working showcase: each part of this site is a real
          component that can be adapted to a specific business.
        </SectionHeading>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--nx-r-lg)] border border-line bg-line lg:grid-cols-3">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <article key={it.title} className="flex flex-col bg-[#04060c] p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line text-magenta">
                  <Icon size={21} />
                </span>
                <h3 className="mt-6 text-[1.25rem] font-semibold">{it.title}</h3>
                <dl className="mt-4 flex-1 space-y-4 text-[0.93rem]">
                  <div>
                    <dt className="text-text">What it shows</dt>
                    <dd className="mt-1 text-muted">{it.shows}</dd>
                  </div>
                  <div>
                    <dt className="text-text">How it is built</dt>
                    <dd className="mt-1 text-muted">{it.built}</dd>
                  </div>
                </dl>
                <div className="mt-7">
                  {it.action.type === "chat" ? (
                    <OpenChatButton variant="outline">{it.action.label}</OpenChatButton>
                  ) : (
                    <Link
                      href={it.action.href}
                      className="nx-neon-border relative inline-flex h-11 items-center rounded-[10px] bg-white/[0.02] px-5 text-[0.95rem] text-text hover:bg-white/[0.06]"
                    >
                      {it.action.label}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
