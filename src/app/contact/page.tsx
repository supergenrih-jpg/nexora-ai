import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ConsultationForm } from "@/components/sections/ConsultationForm";
import { serviceOptions, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a free consultation with NEXORA AI.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const preset = serviceOptions.find((s) => s === service);
  return (
    <>
      <PageHeader title="Request a consultation">
        Tell us about your business and the challenge you want to solve. The first conversation is free.
      </PageHeader>
      <div className="nx-container max-w-3xl pb-[var(--nx-section-y)]">
        <div className="nx-glass nx-neon-border relative rounded-[var(--nx-r-lg)] p-6 sm:p-8">
          <ConsultationForm defaultService={preset} />
        </div>
        <p className="mt-6 text-center text-[0.9rem] text-muted">
          Prefer email?{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-text underline underline-offset-2 hover:text-cyan">
            {siteConfig.contact.email}
          </a>
        </p>
      </div>
    </>
  );
}
