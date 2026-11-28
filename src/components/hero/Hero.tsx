"use client";

import { motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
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
          <Badge>AI DEVELOPMENT FOR BUSINESS</Badge>
        </motion.div>

        <motion.h1
          id="hero-title"
          {...rise(0.08)}
          className="mt-6 max-w-[16ch] text-[clamp(2.5rem,6.4vw,4.75rem)] font-semibold text-white md:max-w-none"
        >
          Automate complexity. <span className="whitespace-nowrap">Scale exponentially.</span>
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-6 max-w-[60ch] text-[1.05rem] text-muted md:text-lg">
          We build AI chatbots, intelligent assistants and automations that answer your customers, take routine work
          off your team and help your business grow. 100% remote, any budget welcome.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ButtonLink href="/#contact" size="lg">
            Discuss your project
          </ButtonLink>
          <ButtonLink href="/#services" variant="outline" size="lg">
            See solutions in action
            <Play size={15} className="text-magenta transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
        </motion.div>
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
          className="nx-container mt-16 md:mt-20"
        >
          {children}
        </motion.div>
      )}
    </section>
  );
}
