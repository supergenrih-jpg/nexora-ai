import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { title: "Free call", text: "Tell us about your business and what slows it down. We suggest what is worth automating first." },
  { title: "Proposal for your budget", text: "Name the budget you have. We propose a solution that fits it, with clear scope and timeline." },
  { title: "Build and test", text: "We build the solution, connect it to your tools and test it on your real data." },
  { title: "Launch and support", text: "We launch, train your team and stay available for improvements." },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-line py-[var(--nx-section-y)]">
      <div className="nx-container">
        <SectionHeading id="process-title" title="How we work">
          100% remote, with clients anywhere. Any budget is welcome: tell us what you have, and we&rsquo;ll agree on what
          fits.
        </SectionHeading>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--nx-r-lg)] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-[#04060c] p-7">
              <span className="font-display text-sm text-cyan">Step {i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
