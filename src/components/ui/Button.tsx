import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-[10px] font-medium whitespace-nowrap transition-[transform,box-shadow,background-color,opacity] duration-200 disabled:cursor-not-allowed disabled:opacity-50 active:translate-y-px";

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-12 px-6 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[image:var(--nx-grad)] shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_8px_30px_-8px_rgba(255,43,214,0.55)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.18)_inset,0_10px_38px_-6px_rgba(255,43,214,0.75)]",
  outline:
    "nx-neon-border text-text bg-white/[0.02] hover:bg-white/[0.06] hover:shadow-[var(--nx-glow-magenta)]",
  ghost: "text-muted hover:text-text hover:bg-white/[0.05]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${sizes[size]} ${variants[variant]} ${extra}`;
}

type CommonProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function Button({ variant, size, className = "", children, ...rest }: CommonProps & ComponentProps<"button">) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  className = "",
  children,
  ...rest
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}
