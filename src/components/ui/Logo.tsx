import Link from "next/link";

export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nx-logo-a" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#19E3FF" />
          <stop offset="1" stopColor="#2F6BFF" />
        </linearGradient>
        <linearGradient id="nx-logo-b" x1="32" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF2BD6" />
          <stop offset="1" stopColor="#7A3DFF" />
        </linearGradient>
      </defs>
      <path d="M6 26 C6 12, 13 6, 18 12 S 26 20, 26 6" stroke="url(#nx-logo-a)" strokeWidth="3" strokeLinecap="round" />
      <path d="M6 6 C10 16, 14 24, 20 20 S 26 14, 26 26" stroke="url(#nx-logo-b)" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-md" aria-label="NEXORA AI home">
      <LogoMark />
      <span className="font-display text-[1.2rem] font-semibold tracking-tight text-text">
        Nexora<span className="ml-1 text-muted font-medium">AI</span>
      </span>
    </Link>
  );
}
