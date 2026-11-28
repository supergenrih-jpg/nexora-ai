"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Ribbons } from "./Ribbons";
import { Starfield } from "./Starfield";
import type { ReactNode } from "react";

export function Hero({ children }: { children?: ReactNode }) {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative isolate overflow-hidden pt-[120px] pb-16 md:pt-[136px]" aria-labelledby="hero-title">
      {/* background layers */}
      <div className="absolute inset-0 -z-10">
        <Starfield className="absolute inset-0" />
        <Ribbons className="absolute -left-[4%] top-0 h-full w-[46%] opacity-95 max-md:-left-[30%] max-md:w-[120%] max-md:opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black" />
      </div>

      <div className="nx-container flex flex-col items-center text-center">
        <motion.div {...rise(0)}>
          <Badge>AI CHATBOTS, ASSISTANTS AND AUTOMATION</Badge>
        </motion.div>

        <motion.h1
          id="hero-title"
          {...rise(0.08)}
          className="mt-6 max-w-[20ch] text-[clamp(2.4rem,5.8vw,4.4rem)] font-semibold text-white"
        >
          Stop losing customers to slow replies and manual work
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-6 max-w-[60ch] text-[1.05rem] text-muted md:text-lg">
          We build AI that answers your customers 24/7 and takes routine work off your team. Tell us your budget, and
          we&rsquo;ll build what fits it.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ButtonLink href="/#contact" size="lg">
            Get a free proposal
          </ButtonLink>
          <a
            href={`https://t.me/${siteConfig.contact.telegram}`}
            target="_blank"
            rel="noopener"
            className={buttonClasses("outline", "lg")}
          >
            <Send size={16} className="text-cyan" />
            Write on Telegram
          </a>
        </motion.div>

        <motion.ul {...rise(0.3)} className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.92rem] text-muted">
          {["Any budget welcome", "Free first call", "100% remote", "You own the result"].map((x) => (
            <li key={x} className="flex items-center gap-1.5">
              <Check size={16} className="text-ok" />
              {x}
            </li>
          ))}
        </motion.ul>
      </div>

      {children && (
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 40, scale: 0.98 },
                animate: { opacity: 1, y: 0, scale: 1 },
                transition: { duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="nx-container mt-14 md:mt-16"
        >
          {children}
        </motion.div>
      )}
    </section>
  );
}
