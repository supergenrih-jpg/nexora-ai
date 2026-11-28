import type { ReactNode } from "react";
import { Starfield } from "@/components/hero/Starfield";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden pt-[140px] pb-14 md:pt-[170px]">
      <div className="absolute inset-0 -z-10">
        <Starfield className="absolute inset-0" density={0.00008} />
        <div className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,107,255,0.22),transparent)]" />
      </div>
      <div className="nx-container text-center">
        <h1 className="mx-auto max-w-[20ch] text-[clamp(2.4rem,5.5vw,4rem)] font-semibold text-white">{title}</h1>
        {children && <p className="mx-auto mt-5 max-w-[58ch] text-muted md:text-lg">{children}</p>}
      </div>
    </header>
  );
}
