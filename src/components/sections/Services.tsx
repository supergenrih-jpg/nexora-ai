import Link from "next/link";
import { offerings } from "@/config/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

/** Home-page services overview: an editorial list of service and business value. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-[var(--nx-section-y)]">
      <div className="nx-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="services-title" title="What we build for you" align="left">
            Each engagement is scoped to one clear business problem, so you know what changes for your team and your
            customers.
          </SectionHeading>
          <ButtonLink href="/services" variant="outline" className="self-start md:self-auto">
            All solutions in detail
          </ButtonLink>
        </div>

        <ul className="mt-12 border-t border-line">
          {offerings.map((o) => (
            <li key={o.id} className="border-b border-line">
              <Link
                href={`/services#${o.id}`}
                className="group grid gap-2 py-6 transition-colors md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10"
              >
                <h3 className="text-[1.3rem] font-medium text-text transition-colors group-hover:text-cyan md:text-[1.45rem]">
                  {o.service.title}
                </h3>
                <p className="text-muted">{o.service.value[0]}. {o.service.value[1]}.</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
