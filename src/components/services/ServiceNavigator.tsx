import { ArrowDown } from "lucide-react";
import { services } from "@/config/services";

/** Six service tiles under the hero, linking to each detailed section. */
export function ServiceNavigator() {
  return (
    <nav aria-label="Services" className="grid gap-px overflow-hidden rounded-[var(--nx-r-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => {
        const Icon = s.icon;
        return (
          <a key={s.id} href={`#${s.id}`} className="group relative flex gap-4 bg-[#04060c]/95 p-6 transition-colors hover:bg-[#080b18]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-[image:var(--nx-grad-frame)] opacity-0 transition-opacity group-hover:opacity-100"
            />
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-cyan transition-shadow group-hover:shadow-[var(--nx-glow-cyan)]">
              <Icon size={21} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2 font-display text-[1.08rem] font-semibold text-text">
                {s.title}
              </span>
              <span className="mt-1 block text-[0.9rem] text-muted">{s.short}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-[0.85rem] text-cyan opacity-80 group-hover:opacity-100">
                Problem, solution and video <ArrowDown size={14} />
              </span>
            </span>
          </a>
        );
      })}
    </nav>
  );
}
