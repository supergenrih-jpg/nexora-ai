import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Client portal",
  description: "The NEXORA client portal is coming soon.",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <>
      <PageHeader title="Client portal is coming soon">
        Sign-in is not available yet. Clients currently receive project updates directly from our team.
      </PageHeader>
      <div className="nx-container max-w-xl pb-[var(--nx-section-y)]">
        <div className="nx-glass rounded-[var(--nx-r-lg)] p-8 text-center">
          <LockKeyhole size={28} className="mx-auto text-cyan" />
          <p className="mt-4 text-muted">
            Want to become a client? Start with a free consultation and we&rsquo;ll set up access when the portal launches.
          </p>
          <ButtonLink href="/#consultation" className="mt-6">Request a consultation</ButtonLink>
        </div>
      </div>
    </>
  );
}
