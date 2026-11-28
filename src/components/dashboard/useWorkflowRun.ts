"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { stages } from "./demo-data";

export type RunState = "idle" | "running" | "complete";

/** Drives the Run Demo state machine: idle → stage 0..3 → complete. */
export function useWorkflowRun(stageMs = 2200) {
  const [state, setState] = useState<RunState>("idle");
  const [stage, setStage] = useState(-1); // index of current stage
  const [progress, setProgress] = useState(0); // 0..1 within current stage
  const [log, setLog] = useState<{ stage: number; text: string }[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const run = useCallback(() => {
    stop();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 500 : stageMs;
    const tick = 40;
    let s = 0;
    let elapsed = 0;
    let logged = 0;
    setState("running");
    setStage(0);
    setProgress(0);
    setLog([]);

    timer.current = setInterval(() => {
      elapsed += tick;
      const p = Math.min(elapsed / dur, 1);
      setProgress(p);

      // reveal log lines for the stage evenly across its duration
      const lines = stages[s].log;
      const due = Math.min(lines.length, Math.floor(p * lines.length + 0.35));
      if (due > logged) {
        const add = lines.slice(logged, due).map((text) => ({ stage: s, text }));
        logged = due;
        setLog((l) => [...l, ...add]);
      }

      if (p >= 1) {
        if (s < stages.length - 1) {
          s += 1;
          elapsed = 0;
          logged = 0;
          setStage(s);
          setProgress(0);
        } else {
          stop();
          setState("complete");
        }
      }
    }, tick);
  }, [stageMs]);

  const reset = useCallback(() => {
    stop();
    setState("idle");
    setStage(-1);
    setProgress(0);
    setLog([]);
  }, []);

  useEffect(() => stop, []);

  const statusOf = (i: number): "idle" | "running" | "done" =>
    state === "complete" || i < stage ? "done" : i === stage && state === "running" ? "running" : "idle";

  const progressOf = (i: number) => (statusOf(i) === "done" ? 1 : i === stage ? progress : 0);

  const overall = state === "complete" ? 1 : stage < 0 ? 0 : (stage + progress) / stages.length;

  return { state, stage, progress, log, run, reset, statusOf, progressOf, overall };
}
