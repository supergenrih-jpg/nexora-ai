import type { ReactNode } from "react";

/** Thin glowing gradient badge (hero eyebrow). */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="nx-neon-border inline-flex items-center rounded-[8px] bg-[rgba(25,227,255,0.06)] px-3.5 py-1 font-display text-[0.72rem] font-medium tracking-[0.14em] text-[#d9f7ff] shadow-[0_0_22px_-4px_rgba(25,227,255,0.45)]">
      {children}
    </span>
  );
}
