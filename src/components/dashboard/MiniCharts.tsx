/** Small dependency-free SVG charts used inside the dashboard. */

export function Sparkline({
  data,
  color = "var(--nx-cyan)",
  height = 40,
  fill = true,
  progress = 1,
  id,
}: {
  data: number[];
  color?: string;
  height?: number;
  fill?: boolean;
  progress?: number; // 0..1, how much of the line is drawn
  id: string;
}) {
  const w = 120;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, height - 4 - ((v - min) / (max - min || 1)) * (height - 8)]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${w},${height} L0,${height} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`sg-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <clipPath id={`sc-${id}`}>
          <rect x="0" y="0" width={w * progress} height={height} />
        </clipPath>
      </defs>
      <g clipPath={`url(#sc-${id})`}>
        {fill && <path d={area} fill={`url(#sg-${id})`} />}
        <path d={line} fill="none" stroke={color} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

export function Bars({ data, progress = 1, color = "var(--nx-cyan)" }: { data: number[]; progress?: number; color?: string }) {
  const max = Math.max(...data);
  return (
    <div className="flex h-full items-end gap-[3px]" aria-hidden="true">
      {data.map((v, i) => {
        const on = i / data.length < progress;
        return (
          <span
            key={i}
            className="flex-1 rounded-[2px] transition-[height,opacity] duration-150"
            style={{
              height: `${on ? (v / max) * 100 : 8}%`,
              background: color,
              opacity: on ? 0.35 + (v / max) * 0.65 : 0.15,
            }}
          />
        );
      })}
    </div>
  );
}

export function Donut({
  parts,
  size = 64,
  progress = 1,
}: {
  parts: { value: number; color: string; label: string }[];
  size?: number;
  progress?: number;
}) {
  const r = 15.9155; // circumference = 100
  let offset = 25;
  return (
    <svg viewBox="0 0 42 42" width={size} height={size} aria-hidden="true">
      <circle cx="21" cy="21" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="5" />
      {parts.map((p) => {
        const len = p.value * progress;
        const el = (
          <circle
            key={p.label}
            cx="21"
            cy="21"
            r={r}
            fill="none"
            stroke={p.color}
            strokeWidth="5"
            strokeDasharray={`${len} ${100 - len}`}
            strokeDashoffset={offset}
          />
        );
        offset -= p.value;
        return el;
      })}
    </svg>
  );
}
