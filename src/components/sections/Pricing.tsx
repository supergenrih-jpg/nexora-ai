import { Check } from "lucide-react";
import { pricingTiers } from "@/config/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-[var(--nx-section-y)]">
      <div className="nx-container">
        <SectionHeading id="pricing-title" title="Pricing that fits the project">
          Every business and every workflow is different, so we do not sell fixed packages. Pricing depends on scope,
          integrations and requirements, and you get a clear quote before any work begins.
        </SectionHeading>

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {pricingTiers.map((t) => (
            <article
              key={t.name}
              className={`relative flex flex-col rounded-[var(--nx-r-lg)] p-7 ${
                t.featured
                  ? "nx-neon-border bg-[linear-gradient(180deg,rgba(47,107,255,0.10),rgba(255,43,214,0.05))] shadow-[var(--nx-glow-frame)]"
                  : "nx-glass"
              }`}
            >
              <h3 className="text-[1.3rem] font-semibold">{t.name}</h3>
              <p className="mt-3 text-[0.95rem] text-muted">{t.description}</p>
              <p className="mt-6 font-display text-[1.05rem] text-text">Priced by scope</p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                {t.includes.map((i) => (
                  <li key={i} className="flex gap-2.5 text-[0.93rem] text-muted">
                    <Check size={17} className={`mt-0.5 shrink-0 ${t.featured ? "text-magenta" : "text-cyan"}`} />
                    {i}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={`/contact?service=${encodeURIComponent(t.service)}`}
                variant={t.featured ? "primary" : "outline"}
                className="mt-8 w-full"
              >
                {t.cta}
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
