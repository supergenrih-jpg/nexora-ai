"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Maximize2, Pause, Play, X } from "lucide-react";
import { services } from "@/config/services";
import { SELECT_SERVICE_EVENT } from "@/components/sections/ContactForm";
import { buttonClasses } from "@/components/ui/Button";

/**
 * "Pick your problem": the visitor chooses a pain in their own words and instantly
 * sees the solution: a large video, a one-line before/after and a call to action.
 * Until someone picks, the videos advance on their own so the block feels alive.
 */
export function ProblemPicker() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const reduce = useRef(false);
  const s = services[i];

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        const v = videoRef.current;
        if (!v) return;
        if (e.isIntersecting && !reduce.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    if (wrapRef.current) io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);

  // new video selected: play it if the block is on screen
  useEffect(() => {
    setProgress(0);
    const v = videoRef.current;
    if (v && visible.current && !reduce.current) v.play().catch(() => {});
  }, [i]);

  const pick = (n: number) => {
    setAuto(false);
    setI(n);
  };

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const fullscreen = () => {
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    v.play().catch(() => {});
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.();
  };

  return (
    <div ref={wrapRef} className="relative" id="solutions">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[28px] bg-[image:var(--nx-grad-frame)] opacity-30 blur-2xl" />
      <div className="nx-neon-border relative overflow-hidden rounded-[20px] bg-[#05070f]/95 shadow-[var(--nx-glow-frame)]">
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)]">
          {/* problems */}
          <div className="min-w-0 border-line p-4 lg:border-r lg:p-5">
            <p className="px-2 pb-3 font-display text-[1.05rem] font-semibold text-text">What&rsquo;s your problem?</p>
            <div role="tablist" aria-label="Business problems" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
              {services.map((x, n) => {
                const Icon = x.icon;
                const on = n === i;
                return (
                  <button
                    key={x.id}
                    role="tab"
                    aria-selected={on}
                    aria-controls="nx-solution"
                    onClick={() => pick(n)}
                    className={`relative flex shrink-0 items-center gap-3 overflow-hidden rounded-[12px] border px-3.5 py-3 text-left text-[0.93rem] transition-colors max-lg:max-w-[240px] ${
                      on
                        ? "border-cyan/60 bg-cyan/[0.08] text-white shadow-[0_0_26px_-8px_rgba(25,227,255,0.7)]"
                        : "border-line bg-white/[0.02] text-muted hover:border-white/20 hover:text-text"
                    }`}
                  >
                    <Icon size={18} className={`shrink-0 ${on ? "text-cyan" : ""}`} />
                    <span className="leading-snug">{x.problem}</span>
                    {on && auto && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[2px] bg-[image:var(--nx-grad-frame)]"
                        style={{ width: `${progress * 100}%` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* solution */}
          <div id="nx-solution" role="tabpanel" aria-live="polite" className="min-w-0 p-4 pt-0 sm:p-5 sm:pt-0 lg:p-6">
            <div className="relative overflow-hidden rounded-[14px] border border-line bg-black">
              <video
                key={s.id}
                ref={videoRef}
                src={s.video.src}
                poster={s.video.poster}
                muted
                playsInline
                loop={!auto}
                preload="metadata"
                aria-label={s.video.label}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (v.duration) setProgress(v.currentTime / v.duration);
                }}
                onEnded={() => auto && setI((n) => (n + 1) % services.length)}
                onClick={toggle}
                className="block aspect-video w-full cursor-pointer"
              />
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? "Pause video" : "Play video"}
                className={`absolute flex items-center justify-center rounded-full text-white transition-all duration-300 ${
                  playing
                    ? "bottom-3 left-3 h-9 w-9 bg-black/55 opacity-70 hover:opacity-100"
                    : "top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 bg-[image:var(--nx-grad)] shadow-[0_0_0_8px_rgba(255,255,255,0.06),0_0_50px_rgba(255,43,214,0.6)]"
                }`}
              >
                {playing ? <Pause size={16} /> : <Play size={24} className="ml-1 fill-white" />}
              </button>
              <button
                type="button"
                onClick={fullscreen}
                aria-label="Watch fullscreen"
                className="absolute bottom-3 left-14 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-70 transition-opacity hover:opacity-100"
              >
                <Maximize2 size={15} />
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="flex gap-3 rounded-[12px] border border-danger/30 bg-danger/[0.06] p-4">
                <X size={20} className="mt-0.5 shrink-0 text-danger" />
                <div>
                  <p className="text-[0.78rem] font-medium text-[#ffb3c3]">Before</p>
                  <p className="mt-0.5 text-[0.95rem] text-text">{s.before}</p>
                </div>
              </div>
              <div className="flex gap-3 rounded-[12px] border border-ok/30 bg-ok/[0.06] p-4">
                <Check size={20} className="mt-0.5 shrink-0 text-ok" />
                <div>
                  <p className="text-[0.78rem] font-medium text-[#b3ffdc]">After</p>
                  <p className="mt-0.5 text-[0.95rem] text-text">{s.after}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-[1.05rem] text-muted">
                Solution: <span className="text-white">{s.title}</span>
              </p>
              <div className="flex gap-2">
                <a href={`#${s.id}`} className={buttonClasses("ghost", "md")}>
                  Details
                </a>
                <a
                  href="#contact"
                  onClick={() => window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: s.title }))}
                  className={buttonClasses("primary", "md")}
                >
                  I want this
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
