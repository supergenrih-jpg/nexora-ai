"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, Gauge, Info, LayoutGrid, Play, RotateCcw, Workflow } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Bars, Donut, Sparkline } from "./MiniCharts";
import { Connector, WorkflowNode } from "./WorkflowNode";
import { useWorkflowRun } from "./useWorkflowRun";
import { forecastSeries, ingestSeries, intentSplit, optimizations, stages, weeklyRequests } from "./demo-data";

type View = "overview" | "pipelines" | "analytics" | "optimization";

const nav: { id: View; label: string; icon: typeof Workflow }[] = [
  { id: "overview", label: "Dashboard", icon: LayoutGrid },
  { id: "pipelines", label: "Pipelines", icon: Workflow },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "optimization", label: "Optimization", icon: Gauge },
];

export function WorkflowDashboard({ autoplay = false }: { autoplay?: boolean }) {
  const [view, setView] = useState<View>("pipelines");
  const wf = useWorkflowRun();
  const logRef = useRef<HTMLOListElement>(null);
  const { run } = wf;

  useEffect(() => {
    if (autoplay) run();
  }, [autoplay, run]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [wf.log.length]);

  const startDemo = () => {
    setView("pipelines");
    wf.run();
  };

  const current = wf.stage >= 0 ? stages[wf.stage] : null;
  const statusText =
    wf.state === "idle"
      ? "Ready. Press Run Demo to process the sample dataset."
      : wf.state === "complete"
        ? "All 4 stages complete."
        : `Stage ${wf.stage + 1} of 4: ${current?.title}`;

  return (
    <div className="relative">
      {/* outer neon glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[28px] bg-[image:var(--nx-grad-frame)] opacity-40 blur-2xl"
      />
      <div className="nx-neon-border relative rounded-[20px] bg-[#05070f] p-[6px] shadow-[var(--nx-glow-frame)] sm:p-2">
        <div className="nx-neon-border relative flex overflow-hidden rounded-[14px] bg-[linear-gradient(180deg,#0a0e1c_0%,#060812_100%)] max-md:flex-col">
          {/* sidebar */}
          <aside className="flex shrink-0 border-line md:w-[148px] md:flex-col md:border-r max-md:border-b">
            <div className="hidden items-center gap-2 px-4 pt-4 pb-5 md:flex">
              <LogoMark size={22} />
              <span className="font-display text-sm font-semibold">Core</span>
            </div>
            <div role="tablist" aria-label="Dashboard views" className="flex w-full gap-1 p-2 md:flex-col md:p-2 md:pt-0 max-md:overflow-x-auto">
              {nav.map((n) => {
                const Icon = n.icon;
                const on = view === n.id;
                return (
                  <button
                    key={n.id}
                    role="tab"
                    aria-selected={on}
                    aria-controls={`nx-view-${n.id}`}
                    onClick={() => setView(n.id)}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[0.8rem] whitespace-nowrap transition-colors max-md:flex-1 max-md:justify-center ${
                      on ? "bg-white/[0.07] text-text" : "text-muted hover:bg-white/[0.04] hover:text-text"
                    }`}
                  >
                    <Icon size={15} className={on ? "text-cyan" : ""} />
                    <span className="max-sm:hidden">{n.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* main */}
          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-[1.02rem] font-semibold text-text sm:text-lg">
                  Nexora Core: Workflow Control
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-[0.72rem] text-muted">
                  <Info size={12} className="text-warn" />
                  Demonstration data. Not real customers or results.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {wf.state !== "idle" && (
                  <Button variant="ghost" size="sm" onClick={wf.reset} aria-label="Reset demo">
                    <RotateCcw size={14} />
                  </Button>
                )}
                <Button size="sm" onClick={startDemo} disabled={wf.state === "running"}>
                  <Play size={14} />
                  {wf.state === "complete" ? "Run again" : wf.state === "running" ? "Running…" : "Run Demo"}
                </Button>
              </div>
            </div>

            {/* status + overall progress */}
            <div className="mt-4 flex items-center gap-3" aria-live="polite">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  wf.state === "running" ? "bg-cyan nx-pulse" : wf.state === "complete" ? "bg-ok" : "bg-faint"
                }`}
              />
              <p className="min-w-0 flex-1 truncate text-[0.8rem] text-muted">{statusText}</p>
              <span className="font-display text-[0.8rem] tabular-nums text-text">{Math.round(wf.overall * 100)}%</span>
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]"
              role="progressbar"
              aria-label="Workflow progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(wf.overall * 100)}
            >
              <div
                className="h-full rounded-full bg-[image:var(--nx-grad-frame)]"
                style={{ width: `${wf.overall * 100}%` }}
              />
            </div>

            <div className="mt-5 min-h-[300px]">
              {view === "pipelines" && (
                <div id="nx-view-pipelines" role="tabpanel">
                  <div className="relative">
                  <div className="grid gap-0 lg:grid-cols-[1fr_28px_1fr_28px_1fr_28px_1fr] lg:items-stretch">
                    {stages.map((s, i) => {
                      const st = wf.statusOf(i);
                      const p = wf.progressOf(i);
                      return (
                        <div key={s.id} className="contents">
                          <WorkflowNode index={i} title={s.title} subtitle={s.subtitle} status={st} progress={p}>
                            <NodeBody id={s.id} progress={p} />
                          </WorkflowNode>
                          {i < stages.length - 1 && (
                            <Connector active={st === "running"} done={st === "done"} />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {wf.state === "idle" && (
                    <button
                      type="button"
                      onClick={startDemo}
                      aria-label="Run the workflow demo"
                      className="group absolute top-1/2 left-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[image:var(--nx-grad)] shadow-[0_0_0_8px_rgba(255,255,255,0.06),0_0_50px_rgba(255,43,214,0.6)] transition-transform hover:scale-105 lg:flex"
                    >
                      <Play size={24} className="ml-1 fill-white text-white" />
                    </button>
                  )}
                  </div>

                  <div className="mt-4 rounded-[10px] border border-line bg-black/40 p-3">
                    <p className="text-[0.7rem] font-medium text-faint">Run log</p>
                    <ol ref={logRef} className="mt-1.5 h-[76px] space-y-1 overflow-y-auto pr-1 text-[0.76rem]">
                      {wf.log.length === 0 && <li className="text-faint">No activity yet.</li>}
                      {wf.log.map((l, i) => (
                        <li key={i} className="flex gap-2 text-muted">
                          <span className="shrink-0 font-display text-cyan tabular-nums">{l.stage + 1}</span>
                          <span>{l.text}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {view === "overview" && (
                <div id="nx-view-overview" role="tabpanel" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: "Records processed", value: 1240, stage: 0, series: ingestSeries, color: "var(--nx-cyan)" },
                    { label: "Conversations flagged", value: 18, stage: 1, series: [3, 5, 4, 7, 6, 9, 8, 11, 12, 15, 16, 18], color: "var(--nx-magenta)" },
                    { label: "Requests prioritized", value: 312, stage: 2, series: forecastSeries, color: "var(--nx-blue)" },
                    { label: "Replies drafted", value: 64, stage: 3, series: [4, 9, 14, 20, 26, 31, 38, 44, 50, 55, 60, 64], color: "var(--nx-ok)" },
                  ].map((t) => {
                    const p = wf.progressOf(t.stage);
                    return (
                      <div key={t.label} className="rounded-[12px] border border-line bg-white/[0.02] p-4">
                        <p className="text-[0.74rem] text-muted">{t.label}</p>
                        <p className="mt-1 font-display text-2xl font-semibold tabular-nums">
                          {Math.round(t.value * p).toLocaleString("en-US")}
                        </p>
                        <div className="mt-3 h-10">
                          <Sparkline id={`ov-${t.stage}`} data={t.series} color={t.color} progress={p} />
                        </div>
                      </div>
                    );
                  })}
                  <p className="text-[0.76rem] text-faint sm:col-span-2 lg:col-span-4">
                    {wf.state === "idle"
                      ? "Tiles fill in as the demo pipeline runs."
                      : "Counts come from the sample dataset used in this demo."}
                  </p>
                </div>
              )}

              {view === "analytics" && (
                <div id="nx-view-analytics" role="tabpanel" className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
                  <div className="rounded-[12px] border border-line bg-white/[0.02] p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[0.8rem] text-text">Requests per day</p>
                      <div className="flex gap-3 text-[0.7rem] text-muted">
                        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-cyan" />Automated</span>
                        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-magenta" />Escalated</span>
                      </div>
                    </div>
                    <div className="mt-4 flex h-44 items-end gap-2 sm:gap-3">
                      {weeklyRequests.map((d) => (
                        <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                          <div className="flex w-full flex-1 flex-col justify-end gap-[2px]">
                            <span className="w-full rounded-t-[3px] bg-magenta/80" style={{ height: `${(d.escalated / 230) * 100}%` }} />
                            <span className="w-full rounded-b-[3px] bg-cyan/80" style={{ height: `${(d.handled / 230) * 100}%` }} />
                          </div>
                          <span className="text-[0.68rem] text-faint">{d.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[12px] border border-line bg-white/[0.02] p-4">
                    <p className="text-[0.8rem] text-text">Intent mix</p>
                    <div className="mt-4 flex items-center gap-5">
                      <Donut parts={intentSplit} size={108} />
                      <ul className="space-y-2 text-[0.78rem]">
                        {intentSplit.map((s) => (
                          <li key={s.label} className="flex items-center gap-2 text-muted">
                            <i className="h-2 w-2 rounded-sm" style={{ background: s.color }} />
                            {s.label}
                            <span className="ml-auto pl-3 tabular-nums text-text">{s.value}%</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-5 text-[0.72rem] text-faint">Sample week. Illustrative only.</p>
                  </div>
                </div>
              )}

              {view === "optimization" && (
                <div id="nx-view-optimization" role="tabpanel" className="space-y-3">
                  {optimizations.map((o) => (
                    <div
                      key={o.title}
                      className="flex flex-col gap-2 rounded-[12px] border border-line bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="text-[0.88rem] text-text">{o.title}</p>
                        <p className="mt-0.5 text-[0.78rem] text-muted">{o.detail}</p>
                      </div>
                      <span className="shrink-0 self-start rounded-md border border-line px-2 py-1 text-[0.7rem] text-muted sm:self-center">
                        {o.effort}
                      </span>
                    </div>
                  ))}
                  <p className="text-[0.76rem] text-faint">Suggestions are generated from the sample dataset.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NodeBody({ id, progress }: { id: (typeof stages)[number]["id"]; progress: number }) {
  if (id === "ingest")
    return (
      <div className="flex h-full items-end gap-3">
        <div className="shrink-0">
          <p className="font-display text-lg font-semibold leading-none tabular-nums">
            {Math.round(1240 * progress).toLocaleString("en-US")}
          </p>
          <p className="mt-1 text-[0.66rem] text-faint">records</p>
        </div>
        <div className="h-full min-w-0 flex-1">
          <Bars data={ingestSeries} progress={progress} />
        </div>
      </div>
    );
  if (id === "analyze")
    return (
      <div className="flex h-full items-center gap-3">
        <Donut parts={intentSplit} size={54} progress={progress} />
        <ul className="min-w-0 space-y-0.5 text-[0.66rem] text-muted">
          {intentSplit.map((s) => (
            <li key={s.label} className="flex items-center gap-1.5 truncate">
              <i className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: s.color }} />
              {s.label}
            </li>
          ))}
        </ul>
      </div>
    );
  if (id === "decide")
    return (
      <div className="flex h-full flex-col">
        <p className="text-[0.66rem] text-faint">Projected demand</p>
        <div className="min-h-0 flex-1">
          <Sparkline id="node-decide" data={forecastSeries} color="var(--nx-magenta)" progress={progress} />
        </div>
      </div>
    );
  return (
    <ul className="flex h-full flex-col justify-center gap-1.5 text-[0.74rem]">
      <li className="flex justify-between text-muted">
        Replies drafted <span className="tabular-nums text-text">{Math.round(64 * progress)}</span>
      </li>
      <li className="flex justify-between text-muted">
        Tasks created <span className="tabular-nums text-text">{Math.round(9 * progress)}</span>
      </li>
      <li className="flex justify-between text-muted">
        Sent to customers <span className="tabular-nums text-text">0</span>
      </li>
    </ul>
  );
}
