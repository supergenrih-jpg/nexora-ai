import type { ReactNode } from "react";

export const inputClasses =
  "w-full rounded-[10px] border border-line bg-white/[0.03] px-3.5 py-2.5 text-[0.95rem] text-text placeholder:text-faint transition-colors focus:border-cyan/60 focus:bg-white/[0.05] focus:outline-none aria-[invalid=true]:border-danger/70";

export function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[0.84rem] text-text">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-[0.78rem] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[0.76rem] text-faint">{hint}</p>
      ) : null}
    </div>
  );
}
