import { Check, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

export function WorkflowNode({
  index,
  title,
  subtitle,
  status,
  progress,
  children,
}: {
  index: number;
  title: string;
  subtitle: string;
  status: "idle" | "running" | "done";
  progress: number;
  children: ReactNode;
}) {
  const active = status === "running";
  const done = status === "done";
  return (
    <div
      className={`relative flex h-full min-w-0 flex-col rounded-[12px] border p-3.5 transition-[border-color,box-shadow,background-color] duration-300 ${
        active
          ? "border-cyan/60 bg-[rgba(25,227,255,0.06)] shadow-[0_0_28px_-6px_rgba(25,227,255,0.55)]"
          : done
            ? "border-magenta/35 bg-white/[0.03]"
            : "border-line bg-white/[0.02]"
      }`}
      aria-current={active ? "step" : undefined}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-display text-[0.86rem] font-semibold leading-tight text-text">
            {index + 1}. {title}
          </p>
          <p className="mt-0.5 truncate text-[0.72rem] text-muted">{subtitle}</p>
        </div>
        <span
          className={`flex h-5 shrink-0 items-center gap-1 rounded-full px-1.5 text-[0.65rem] font-medium ${
            active ? "bg-cyan/15 text-cyan" : done ? "bg-ok/15 text-ok" : "bg-white/[0.06] text-faint"
          }`}
        >
          {active ? <Loader2 size={11} className="animate-spin" /> : done ? <Check size={11} /> : null}
          {active ? "Running" : done ? "Done" : "Idle"}
        </span>
      </div>

      <div className="mt-3 h-[58px]">{children}</div>

      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.06]" aria-hidden="true">
        <div
          className="h-full rounded-full bg-[image:var(--nx-grad-frame)]"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>
    </div>
  );
}

/** Connector between nodes: horizontal on large screens, vertical on small. */
export function Connector({ active, done }: { active: boolean; done: boolean }) {
  return (
    <div className="relative flex items-center justify-center max-lg:h-6 lg:w-full" aria-hidden="true">
      <svg className="h-full w-full max-lg:hidden" viewBox="0 0 40 10" preserveAspectRatio="none">
        <line
          x1="0"
          y1="5"
          x2="40"
          y2="5"
          stroke={done ? "var(--nx-magenta)" : active ? "var(--nx-cyan)" : "rgba(255,255,255,0.15)"}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
          style={active ? { animation: "nx-dash .6s linear infinite" } : undefined}
        />
      </svg>
      <svg className="h-full w-3 lg:hidden" viewBox="0 0 10 24" preserveAspectRatio="none">
        <line
          x1="5"
          y1="0"
          x2="5"
          y2="24"
          stroke={done ? "var(--nx-magenta)" : active ? "var(--nx-cyan)" : "rgba(255,255,255,0.15)"}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
          style={active ? { animation: "nx-dash .6s linear infinite" } : undefined}
        />
      </svg>
      <span
        className={`absolute h-2 w-2 rounded-full ${done ? "bg-magenta" : active ? "bg-cyan nx-pulse" : "bg-white/20"}`}
      />
    </div>
  );
}
