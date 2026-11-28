import { Send } from "lucide-react";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

/** Mid-page call to action for visitors who are interested but unsure which service they need. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-line py-[var(--nx-section-y)]">
      <div className="nx-container">
        <div className="nx-neon-border relative overflow-hidden rounded-[var(--nx-r-lg)] bg-[radial-gradient(120%_140%_at_0%_0%,rgba(25,227,255,0.14),transparent_55%),radial-gradient(120%_140%_at_100%_100%,rgba(255,43,214,0.16),transparent_55%)] px-6 py-12 text-center shadow-[var(--nx-glow-frame)] sm:px-12">
          <h2 id="cta-title" className="text-[clamp(1.8rem,3.8vw,2.8rem)] font-semibold text-white">
            Not sure what you need?
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-muted md:text-lg">
            Describe your problem and the budget you have. We&rsquo;ll suggest the right solution for free, with no
            obligation.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/#contact" size="lg">
              Get a free proposal
            </ButtonLink>
            <a href={`https://t.me/${siteConfig.contact.telegram}`} target="_blank" rel="noopener" className={buttonClasses("outline", "lg")}>
              <Send size={16} className="text-cyan" />
              Write on Telegram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
