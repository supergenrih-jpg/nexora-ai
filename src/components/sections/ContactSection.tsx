import { ConsultationForm } from "./ConsultationForm";
import { siteConfig } from "@/config/site";

const steps = [
  { title: "Tell us about the problem", text: "Share what slows your team down or where customers wait." },
  { title: "Free consultation call", text: "We look at your tools and processes and suggest what is worth automating." },
  { title: "Scoped proposal", text: "You get a clear plan with scope and price before any work starts." },
];

export function ContactSection() {
  return (
    <section id="consultation" aria-labelledby="consultation-title" className="relative py-[var(--nx-section-y)]">
      <div className="nx-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="consultation-title" className="text-[clamp(2rem,4vw,3rem)] font-semibold">
            Request a consultation
          </h2>
          <p className="mt-4 max-w-[44ch] text-muted">
            Describe your business and the challenge you want to solve. The first conversation is free and comes
            with no obligation.
          </p>
          <ol className="mt-10 space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line font-display text-sm text-cyan">
                  {i + 1}
                </span>
                <div>
                  <p className="font-display font-medium text-text">{s.title}</p>
                  <p className="mt-0.5 text-[0.92rem] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[0.9rem] text-muted">
            Prefer email? Write to{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-text underline underline-offset-2 hover:text-cyan">
              {siteConfig.contact.email}
            </a>
          </p>
        </div>

        <div className="nx-glass nx-neon-border relative rounded-[var(--nx-r-lg)] p-6 sm:p-8">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}
