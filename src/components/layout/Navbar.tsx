"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/ui/Logo";
import { OpenChatButton } from "@/components/ui/OpenChatButton";
import { builtBy, navLinks, resourceLinks } from "@/config/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const resRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close dropdown on outside click / Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (resRef.current && !resRef.current.contains(e.target as Node)) setResOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setResOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-line bg-black/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="border-b border-line bg-[linear-gradient(90deg,rgba(25,227,255,0.10),rgba(47,107,255,0.08),rgba(255,43,214,0.10))]">
        <p className="nx-container flex h-8 items-center justify-center gap-1.5 text-center text-[0.76rem] text-muted">
          <span className="max-sm:hidden">Demo project by {builtBy.name}: a showcase of AI solutions for business.</span>
          <span className="sm:hidden">Demo project by {builtBy.name}</span>
          <a
            href={builtBy.url}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-0.5 text-text underline-offset-2 hover:text-cyan hover:underline"
          >
            Visit {builtBy.name}
            <ArrowUpRight size={13} />
          </a>
        </p>
      </div>
      <nav className="nx-container flex h-[72px] items-center justify-between" aria-label="Main">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3.5 py-2 text-[0.92rem] text-muted transition-colors hover:text-text"
            >
              {l.label}
            </Link>
          ))}

          <div className="relative" ref={resRef}>
            <button
              type="button"
              aria-expanded={resOpen}
              aria-haspopup="true"
              onClick={() => setResOpen((v) => !v)}
              className="flex items-center gap-1 rounded-md px-3.5 py-2 text-[0.92rem] text-muted transition-colors hover:text-text"
            >
              Resources
              <ChevronDown size={15} className={`transition-transform ${resOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {resOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="nx-glass absolute right-0 top-full mt-2 w-72 rounded-[var(--nx-r-md)] p-2 shadow-2xl"
                >
                  {resourceLinks.map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      onClick={() => setResOpen(false)}
                      className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.05]"
                    >
                      <span className="block text-sm text-text">{r.label}</span>
                      <span className="block text-xs text-muted">{r.description}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <OpenChatButton size="sm" className="ml-3">
            Talk to the AI
          </OpenChatButton>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-text md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 104px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-y-auto bg-black/95 md:hidden"
          >
            <div className="nx-container flex flex-col gap-1 py-6">
              {[...navLinks, ...resourceLinks].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-3 font-display text-xl text-text hover:bg-white/[0.04]"
                >
                  {l.label}
                </Link>
              ))}
              <OpenChatButton size="lg" className="mt-6" onClick={() => setMobileOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
