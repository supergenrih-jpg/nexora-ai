"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play } from "lucide-react";

/**
 * Muted, looping MP4 demonstration. Plays only while visible (saves data and CPU),
 * never autoplays for people who prefer reduced motion.
 */
export function ServiceVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce && !userPaused.current) v.play().catch(() => {});
        else if (!e.isIntersecting) v.pause();
      },
      { threshold: 0.45 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-2 rounded-[22px] bg-[image:var(--nx-grad-frame)] opacity-30 blur-xl" />
      <div className="nx-neon-border relative overflow-hidden rounded-[16px] bg-black">
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={toggle}
          className="block aspect-video w-full cursor-pointer"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause video" : "Play video"}
          className={`absolute flex items-center justify-center rounded-full text-white transition-all duration-300 ${
            playing
              ? "right-3 bottom-3 h-9 w-9 bg-black/55 opacity-70 hover:opacity-100"
              : "top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 bg-[image:var(--nx-grad)] shadow-[0_0_0_8px_rgba(255,255,255,0.06),0_0_50px_rgba(255,43,214,0.6)]"
          }`}
        >
          {playing ? <Pause size={16} /> : <Play size={24} className="ml-1 fill-white" />}
        </button>
        <button
          type="button"
          aria-label="Watch fullscreen"
          onClick={() => {
            const v = ref.current;
            if (!v) return;
            userPaused.current = false;
            v.play().catch(() => {});
            const el = v as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
            if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
            else el.webkitEnterFullscreen?.();
          }}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-70 transition-opacity hover:opacity-100"
        >
          <Maximize2 size={15} />
        </button>
      </div>
    </div>
  );
}
