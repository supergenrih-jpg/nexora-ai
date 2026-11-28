"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { navLinks } from "@/config/site";
import { services } from "@/config/services";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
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
        scrolled || mobileOpen ? "border-b border-line bg-black/70 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="nx-container flex h-[72px] items-center justify-between" aria-label="Main">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-1 rounded-md px-3.5 py-2 text-[0.92rem] text-muted transition-colors hover:text-text"
            >
              Services
              <ChevronDown size={15} className={`transition-transform ${menuOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="nx-glass absolute left-0 top-full mt-2 w-80 rounded-[var(--nx-r-md)] p-2 shadow-2xl"
                >
                  {services.map((s) => {
                    const Icon = s.icon;
                    return (
                      <Link
                        key={s.id}
                        href={`/#${s.id}`}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.05]"
                      >
                        <Icon size={17} className="mt-0.5 shrink-0 text-cyan" />
                        <span>
                          <span className="block text-sm text-text">{s.title}</span>
                          <span className="block text-xs text-muted">{s.short}</span>
                        </span>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-md px-3.5 py-2 text-[0.92rem] text-muted transition-colors hover:text-text">
              {l.label}
            </Link>
          ))}
          <ButtonLink href="/#contact" size="sm" className="ml-3">
            Discuss your project
          </ButtonLink>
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
            animate={{ opacity: 1, height: "calc(100dvh - 72px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-y-auto bg-black/95 md:hidden"
          >
            <div className="nx-container flex flex-col gap-1 py-6">
              <p className="px-2 pb-1 text-sm text-faint">Services</p>
              {services.map((s) => (
                <Link
                  key={s.id}
                  href={`/#${s.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 font-display text-lg text-text hover:bg-white/[0.04]"
                >
                  {s.title}
                </Link>
              ))}
              <div className="my-3 h-px bg-line" />
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 font-display text-lg text-text hover:bg-white/[0.04]"
                >
                  {l.label}
                </Link>
              ))}
              <ButtonLink href="/#contact" size="lg" className="mt-6" onClick={() => setMobileOpen(false)}>
                Discuss your project
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
