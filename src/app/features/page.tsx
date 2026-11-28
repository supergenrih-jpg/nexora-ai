import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Features } from "@/components/sections/Features";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Features",
  description: "AI chatbots, business assistants, workflow automation, AI integration, e-commerce AI and custom AI solutions.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHeader title="Capabilities built for real business work">
        From answering customers to running back-office processes, these are the building blocks NEXORA combines for
        each client.
      </PageHeader>
      <div className="-mt-16">
        <Features />
      </div>
      <div className="nx-container -mt-10 mb-10 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
        <ButtonLink href="/demo" variant="outline">Try the interactive demo</ButtonLink>
        <ButtonLink href="/#consultation">Request a consultation</ButtonLink>
      </div>
    </>
  );
}
