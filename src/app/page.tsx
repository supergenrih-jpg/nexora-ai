import { Hero } from "@/components/hero/Hero";
import { ProblemPicker } from "@/components/services/ProblemPicker";
import { ServiceSection } from "@/components/services/ServiceSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { services } from "@/config/services";

export default function Home() {
  return (
    <>
      <Hero>
        <ProblemPicker />
      </Hero>
      <section id="services" aria-labelledby="services-title" className="pt-[var(--nx-section-y)]">
        <div className="nx-container pb-14">
          <SectionHeading id="services-title" title="Six problems we solve with AI">
            Each one: what it costs you today, what changes with AI, and a short video of it working.
          </SectionHeading>
        </div>
        {services.slice(0, 3).map((s, i) => (
          <ServiceSection key={s.id} s={s} flip={i % 2 === 1} />
        ))}
        <CtaBand />
        {services.slice(3).map((s, i) => (
          <ServiceSection key={s.id} s={s} flip={(i + 3) % 2 === 1} />
        ))}
      </section>
      <Process />
      <Contact />
    </>
  );
}
