import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { offerings } from "@/config/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="py-[var(--nx-section-y)]">
      <div className="nx-container">
        <SectionHeading id="features-title" title="Intelligence That Moves Business Forward">
          Six ways NEXORA puts AI to work in a small or growing business, from the first customer message to the
          last step of a back-office process.
        </SectionHeading>

        {/* one panel divided by hairlines, not six floating cards */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--nx-r-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((o) => {
            const Icon = o.icon;
            return (
              <article
                key={o.id}
                className="group relative flex flex-col bg-[#04060c] p-7 transition-colors duration-300 hover:bg-[#080b16]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-7 top-0 h-px bg-[image:var(--nx-grad-frame)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-cyan transition-[box-shadow,color,border-color] duration-300 group-hover:border-cyan/40 group-hover:text-white group-hover:shadow-[var(--nx-glow-cyan)]">
                  <Icon size={21} />
                </span>
                <h3 className="mt-6 text-[1.2rem] font-semibold">{o.feature.title}</h3>
                <p className="mt-2.5 flex-1 text-[0.95rem] text-muted">{o.feature.text}</p>
                <Link
                  href={`/services#${o.id}`}
                  className="mt-6 inline-flex items-center gap-1 self-start text-[0.9rem] text-text transition-colors hover:text-cyan"
                  aria-label={`Learn more about ${o.feature.title}`}
                >
                  Learn more
                  <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
