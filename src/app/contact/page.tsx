import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ConsultationForm } from "@/components/sections/ConsultationForm";
import { builtBy, serviceOptions } from "@/config/site";

export const metadata: Metadata = {
  title: "Lead form demo",
  description: "A demonstration of a validated lead capture flow. Nothing is stored.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const preset = serviceOptions.find((s) => s === service);
  return (
    <>
      <PageHeader title="Lead capture form demo">
        A qualification form with client and server validation, consent and spam protection. Submissions are checked
        and then discarded.
      </PageHeader>
      <div className="nx-container max-w-3xl pb-[var(--nx-section-y)]">
        <div className="nx-glass nx-neon-border relative rounded-[var(--nx-r-lg)] p-6 sm:p-8">
          <ConsultationForm defaultService={preset} />
        </div>
        <p className="mt-6 text-center text-[0.9rem] text-muted">
          Want a form like this connected to your CRM?{" "}
          <a href={builtBy.url} target="_blank" rel="noopener" className="text-text underline underline-offset-2 hover:text-cyan">
            Contact {builtBy.name}
          </a>
        </p>
      </div>
    </>
  );
}
