import { Check, X } from "lucide-react";
import type { Service } from "@/config/services";
import { ServiceVideo } from "./ServiceVideo";
import { DiscussButton } from "./DiscussButton";

export function ServiceSection({ s, flip }: { s: Service; flip: boolean }) {
  const Icon = s.icon;
  return (
    <article id={s.id} aria-labelledby={`${s.id}-title`} className="border-t border-line py-[var(--nx-section-y)]">
      <div className="nx-container">
        <div className={`grid items-center gap-10 lg:gap-12 ${flip ? "lg:grid-cols-[1.25fr_0.75fr] lg:[&>*:first-child]:order-2" : "lg:grid-cols-[0.75fr_1.25fr]"}`}>
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-line bg-white/[0.03] text-cyan shadow-[var(--nx-glow-cyan)]">
              <Icon size={23} />
            </span>
            <h3 id={`${s.id}-title`} className="mt-6 text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold text-white">
              {s.title}
            </h3>
            <p className="mt-2 font-display text-lg text-cyan">{s.short}</p>
            <p className="mt-5 max-w-[52ch] text-muted">{s.intro}</p>
          </div>
          <ServiceVideo {...s.video} />
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-[var(--nx-r-lg)] border border-danger/25 bg-danger/[0.04] p-6 sm:p-7">
            <h4 className="font-display text-lg font-semibold text-[#ffc6d1]">The problem</h4>
            <ul className="mt-4 space-y-3">
              {s.pain.map((x) => (
                <li key={x} className="flex gap-3 text-[0.97rem] text-muted">
                  <X size={18} className="mt-0.5 shrink-0 text-danger" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--nx-r-lg)] border border-cyan/25 bg-cyan/[0.04] p-6 sm:p-7">
            <h4 className="font-display text-lg font-semibold text-[#cdf6ff]">The solution</h4>
            <ul className="mt-4 space-y-3">
              {s.solution.map((x) => (
                <li key={x} className="flex gap-3 text-[0.97rem] text-text">
                  <Check size={18} className="mt-0.5 shrink-0 text-ok" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.35fr]">
          <div className="nx-glass rounded-[var(--nx-r-lg)] p-6 sm:p-7">
            <h4 className="font-display text-lg font-semibold">How it works</h4>
            <ol className="mt-5 space-y-5">
              {s.how.map((h, i) => (
                <li key={h.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line font-display text-sm text-cyan">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display font-medium text-text">{h.title}</p>
                    <p className="mt-0.5 text-[0.93rem] text-muted">{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="nx-glass rounded-[var(--nx-r-lg)] p-6 sm:p-7">
            <h4 className="font-display text-lg font-semibold">Useful for</h4>
            <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {s.usefulFor.map((u) => (
                <div key={u.who}>
                  <dt className="font-medium text-text">{u.who}</dt>
                  <dd className="mt-1 text-[0.93rem] text-muted">{u.what}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7">
              <DiscussButton service={s.title}>Discuss {s.title.replace(" Development", "").replace(" Solutions", "")}</DiscussButton>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
