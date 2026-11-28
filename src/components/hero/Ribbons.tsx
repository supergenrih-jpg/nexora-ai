/**
 * Flowing luminous ribbons — dense bundles of thin bezier strands (SVG).
 * Deterministic geometry (no Math.random) so server and client output match.
 */
type Pt = [number, number];
type Bundle = {
  color: string;
  count: number;
  /** two cubic segments: P0 C1 C2 P1 C3 C4 P2 */
  pts: [Pt, Pt, Pt, Pt, Pt, Pt, Pt];
  spread: number; // fan-out per strand at control points
  twist: number; // phase for ribbon twist
  dur: number;
  delay: number;
};

const bundles: Bundle[] = [
  {
    color: "#19E3FF",
    count: 34,
    pts: [[-60, 940], [260, 820], [420, 560], [250, 420], [80, 290], [120, 40], [420, -60]],
    spread: 5.5,
    twist: 0,
    dur: 18,
    delay: 0,
  },
  {
    color: "#FF2BD6",
    count: 30,
    pts: [[-80, 720], [300, 700], [520, 380], [330, 250], [160, 140], [190, -30], [240, -80]],
    spread: 5,
    twist: 1.3,
    dur: 22,
    delay: -6,
  },
  {
    color: "#2F6BFF",
    count: 22,
    pts: [[-60, 120], [220, 220], [380, 420], [260, 600], [140, 780], [300, 900], [520, 980]],
    spread: 6,
    twist: 2.1,
    dur: 20,
    delay: -3,
  },
  {
    color: "#19E3FF",
    count: 18,
    pts: [[-80, 470], [200, 430], [420, 640], [300, 790], [200, 920], [380, 960], [600, 940]],
    spread: 4.5,
    twist: 0.7,
    dur: 24,
    delay: -10,
  },
  {
    color: "#FF2BD6",
    count: 14,
    pts: [[-60, 300], [120, 360], [240, 520], [140, 640], [60, 760], [10, 860], [-40, 960]],
    spread: 4,
    twist: 2.6,
    dur: 26,
    delay: -14,
  },
];

function strand(b: Bundle, i: number) {
  const k = i - (b.count - 1) / 2;
  // ribbon twist: offset varies along the path so strands cross over like a folded band
  const t1 = Math.sin(b.twist) * k * b.spread;
  const t2 = Math.sin(b.twist + 1.6) * k * b.spread;
  const t3 = Math.sin(b.twist + 3.1) * k * b.spread;
  const [p0, c1, c2, p1, c3, c4, p2] = b.pts;
  const f = (n: number) => n.toFixed(1);
  return (
    `M ${f(p0[0])} ${f(p0[1] + k * 1.2)} ` +
    `C ${f(c1[0] + t1)} ${f(c1[1] + k * b.spread)}, ${f(c2[0] + t2)} ${f(c2[1] - t1)}, ${f(p1[0] + t2)} ${f(p1[1] + t3 * 0.6)} ` +
    `C ${f(c3[0] - t3)} ${f(c3[1] + t2 * 0.6)}, ${f(c4[0] + t1)} ${f(c4[1] + k * 1.4)}, ${f(p2[0] + k * 2.2)} ${f(p2[1])}`
  );
}

export function Ribbons({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 640 900" preserveAspectRatio="xMinYMid slice" className="h-full w-full overflow-visible">
        <defs>
          <filter id="nx-ribbon-halo" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="nx-ribbon-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="nx-ribbon-fade-x" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="0.9" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="nx-ribbon-fade-y" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" />
            <stop offset="0.16" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id="nx-ribbon-mask-y">
            <rect width="640" height="900" fill="url(#nx-ribbon-fade-y)" />
          </mask>
          <mask id="nx-ribbon-mask">
            <g mask="url(#nx-ribbon-mask-y)">
              <rect width="640" height="900" fill="url(#nx-ribbon-fade-x)" />
            </g>
          </mask>
        </defs>

        <g mask="url(#nx-ribbon-mask)">
          {bundles.map((b, bi) => (
            <g
              key={bi}
              style={{
                animation: `nx-ribbon-drift ${b.dur}s ease-in-out ${b.delay}s infinite`,
                transformOrigin: "0% 50%",
                mixBlendMode: "screen",
              }}
            >
              {/* soft halo behind the bundle */}
              <path
                d={strand(b, Math.floor(b.count / 2))}
                fill="none"
                stroke={b.color}
                strokeWidth={b.count * b.spread * 0.55}
                strokeOpacity={0.16}
                filter="url(#nx-ribbon-halo)"
              />
              <g filter="url(#nx-ribbon-glow)">
                {Array.from({ length: b.count }).map((_, i) => (
                  <path
                    key={i}
                    d={strand(b, i)}
                    fill="none"
                    stroke={i % 7 === 0 ? "#ffffff" : b.color}
                    strokeWidth={i % 6 === 0 ? 1.3 : 0.7}
                    strokeOpacity={i % 7 === 0 ? 0.55 : 0.35 + ((i * 41) % 55) / 100}
                    strokeLinecap="round"
                  />
                ))}
              </g>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
