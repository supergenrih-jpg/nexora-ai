import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title}>Last updated: {updated}</PageHeader>
      <div className="nx-container max-w-3xl pb-[var(--nx-section-y)]">
        <p className="rounded-[10px] border border-warn/40 bg-warn/[0.07] px-4 py-3 text-[0.88rem] text-[#ffe3a8]">
          Template text. Replace the bracketed placeholders and have this document reviewed by a legal professional
          before launch.
        </p>
        <div className="mt-10 space-y-8 text-muted [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-text [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-1.5">
          {children}
        </div>
      </div>
    </>
  );
}
