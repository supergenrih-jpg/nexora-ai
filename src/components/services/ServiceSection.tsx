import { ArrowRight, Check, X } from "lucide-react";
import type { Service } from "@/config/services";
import { ServiceVideo } from "./ServiceVideo";
import { DiscussButton } from "./DiscussButton";

/** One service, built to be understood in seconds: before → after, video, who it's for, one action. */
export function ServiceSection({ s, flip }: { s: Service; flip: boolean }) {
  const Icon = s.icon;
  return (
    <article id={s.id} aria-labelledby={`${s.id}-title`} className="border-t border-line py-[var(--nx-section-y)]">
      <div className="nx-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-line bg-white/[0.03] text-cyan shadow-[var(--nx-glow-cyan)]">
            <Icon size={23} />
          </span>
          <div>
            <h3 id={`${s.id}-title`} className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-semibold text-white">
              {s.title}
            </h3>
            <p className="mt-1 font-display text-[1.05rem] text-cyan">{s.short}</p>
          </div>
        </div>

        {/* before → after */}
        <div className="mt-9 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-[var(--nx-r-lg)] border border-danger/30 bg-danger/[0.05] p-6 sm:p-7">
            <p className="flex items-center gap-2 text-sm font-medium text-[#ffb3c3]">
              <X size={17} className="text-danger" /> Without AI
            </p>
            <p className="mt-3 font-display text-[1.25rem] leading-snug font-medium text-white">{s.before}</p>
            <ul className="mt-4 space-y-2">
              {s.pain.map((x) => (
                <li key={x} className="flex gap-2.5 text-[0.93rem] text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-danger/70" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div aria-hidden="true" className="flex items-center justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[image:var(--nx-grad)] text-white shadow-[0_0_30px_-4px_rgba(255,43,214,0.7)] max-md:rotate-90">
              <ArrowRight size={20} />
            </span>
          </div>
          <div className="rounded-[var(--nx-r-lg)] border border-ok/30 bg-ok/[0.05] p-6 sm:p-7">
            <p className="flex items-center gap-2 text-sm font-medium text-[#b3ffdc]">
              <Check size={17} className="text-ok" /> With NEXORA AI
            </p>
            <p className="mt-3 font-display text-[1.25rem] leading-snug font-medium text-white">{s.after}</p>
            <ul className="mt-4 space-y-2">
              {s.solution.map((x) => (
                <li key={x} className="flex gap-2.5 text-[0.93rem] text-text">
                  <Check size={16} className="mt-0.5 shrink-0 text-ok" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* video + who it's for */}
        <div className={`mt-6 grid items-start gap-6 lg:gap-8 ${flip ? "lg:grid-cols-[0.8fr_1.2fr]" : "lg:grid-cols-[1.2fr_0.8fr]"}`}>
          <div className={flip ? "lg:order-2" : ""}>
            <ServiceVideo {...s.video} />
          </div>
          <div className="nx-glass rounded-[var(--nx-r-lg)] p-6 sm:p-7">
            <p className="text-[0.95rem] text-muted">{s.intro}</p>
            <h4 className="mt-6 font-display text-[1.05rem] font-semibold">Useful for</h4>
            <ul className="mt-3 space-y-3">
              {s.usefulFor.map((u) => (
                <li key={u.who} className="text-[0.92rem]">
                  <span className="font-medium text-text">{u.who}:</span> <span className="text-muted">{u.what}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <DiscussButton service={s.title}>I want this for my business</DiscussButton>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
