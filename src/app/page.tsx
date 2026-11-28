import { Hero } from "@/components/hero/Hero";
import { WorkflowDashboard } from "@/components/dashboard/WorkflowDashboard";
import { Features } from "@/components/sections/Features";
import { Services } from "@/components/sections/Services";
import { Showcase } from "@/components/sections/Showcase";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero>
        <div id="demo">
          <WorkflowDashboard />
        </div>
      </Hero>
      <Showcase />
      <Features />
      <Services />
      <ContactSection />
    </>
  );
}
