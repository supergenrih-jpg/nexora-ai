import type { ReactNode } from "react";

export function SectionHeading({
  id,
  title,
  children,
  align = "center",
}: {
  id: string;
  title: string;
  children?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 id={id} className="text-[clamp(2rem,4.2vw,3.1rem)] font-semibold text-white">
        {title}
      </h2>
      {children && <p className={`mt-4 text-muted md:text-lg ${align === "center" ? "mx-auto" : ""} max-w-[56ch]`}>{children}</p>}
    </div>
  );
}
