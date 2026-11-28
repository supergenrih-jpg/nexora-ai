import { Hero } from "@/components/hero/Hero";
import { ServiceNavigator } from "@/components/services/ServiceNavigator";
import { ServiceSection } from "@/components/services/ServiceSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { services } from "@/config/services";

export default function Home() {
  return (
    <>
      <Hero>
        <ServiceNavigator />
      </Hero>
      <section id="services" aria-labelledby="services-title" className="pt-[var(--nx-section-y)]">
        <div className="nx-container pb-14">
          <SectionHeading id="services-title" title="Six ways AI can work for your business">
            For each service: the problem it solves, how the solution works, who it helps, and a short video of it in
            action.
          </SectionHeading>
        </div>
        {services.map((s, i) => (
          <ServiceSection key={s.id} s={s} flip={i % 2 === 1} />
        ))}
      </section>
      <Process />
      <Contact />
    </>
  );
}
