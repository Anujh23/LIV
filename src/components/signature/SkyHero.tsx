import type { CSSProperties } from "react";

type Star = { x: number; y: number; r: number; o: number; tw: boolean; t: number; dl: number };

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1200;
const H = 720;
const r1 = (n: number) => Math.round(n * 10) / 10;

function makeStars(count: number, seed: number, rMin: number, rMax: number, twinkleEvery: number): Star[] {
  const rnd = mulberry32(seed);
  return Array.from({ length: count }, (_, i) => {
    const y = rnd() * H * 0.82;
    return {
      x: r1(rnd() * (W + 80) - 40),
      y: r1(y),
      r: r1(rMin + rnd() * (rMax - rMin)),
      o: Math.round((0.3 + rnd() * 0.55) * 100) / 100,
      tw: i % twinkleEvery === 0,
      t: Math.round((4 + rnd() * 5) * 10) / 10,
      dl: Math.round(rnd() * 40) / 10,
    };
  });
}

const LAYERS: { cls: string; stars: Star[] }[] = [
  { cls: "sky-drift-a", stars: makeStars(70, 11, 0.4, 0.8, 9) },
  { cls: "sky-drift-b", stars: makeStars(40, 29, 0.7, 1.1, 7) },
  { cls: "sky-drift-c", stars: makeStars(16, 53, 1.0, 1.5, 4) },
];

const ARC = "M -40 610 C 260 590 520 470 780 300 S 1100 90 1260 60";
const MONO: CSSProperties = { fontFamily: "var(--font-mono)" };
const delay = (s: number) => ({ "--dl": `${s}s` }) as CSSProperties;

const WAYPOINTS = [
  { x: 481, y: 469, t: "IDEA", dl: 1.6 },
  { x: 914, y: 213, t: "PRE-SEED", dl: 2.6 },
  { x: 1015, y: 151, t: "SEED", dl: 4.2 },
];

const PALETTE = {
  dark: { star: "#F5F3EE", starScale: 1, path: "#D4A142", node: "#0A1B33", label: "#9AA3BF" },
  light: { star: "#012251", starScale: 0.32, path: "#B8862B", node: "#F5F3EE", label: "#4B5573" },
} as const;

export default function SkyHero({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const c = PALETTE[tone];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute inset-x-0 bottom-0 h-20 md:h-28"
        style={{
          background:
            "linear-gradient(to top, rgb(255 138 61 / 0.16), rgb(255 168 84 / 0.08) 35%, rgb(255 200 107 / 0.03) 65%, transparent)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold/35" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        {tone === "dark" && LAYERS.map((layer) => (
          <g key={layer.cls} className={layer.cls}>
            {layer.stars.map((s, i) => (
              <circle
                key={i}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill={c.star}
                opacity={r1(s.o * c.starScale)}
                className={s.tw ? "sky-twinkle" : undefined}
                style={s.tw ? ({ "--o": r1(s.o * c.starScale), "--t": `${s.t}s`, "--dl": `${s.dl}s` } as CSSProperties) : undefined}
              />
            ))}
          </g>
        ))}

        <path d={ARC} fill="none" stroke={c.path} strokeOpacity="0.18" strokeWidth="1" strokeDasharray="2 6" />
        <path
          d={ARC}
          pathLength={1}
          fill="none"
          stroke={c.path}
          strokeWidth="1.25"
          strokeLinecap="round"
          className="sky-arc opacity-40 md:opacity-100"
        />

        {WAYPOINTS.map((p) => (
          <g key={p.t} className="sky-label hidden md:inline" style={delay(p.dl)}>
            <circle cx={p.x} cy={p.y} r="3.5" fill={c.node} stroke={c.path} strokeWidth="1" />
            <text x={p.x + 12} y={p.y + 22} fill={c.label} fontSize="11" letterSpacing="0.9" style={MONO}>
              {p.t}
            </text>
          </g>
        ))}

        <g className="sky-label" style={delay(0.6)}>
        </g>

        <g className="sky-marker" opacity="0">
          <circle r="9" fill="#D4A142" opacity="0.18" />
          <circle r="3" fill="#FFC86B" />
          <animateMotion
            dur="8s"
            begin="0.4s"
            repeatCount="indefinite"
            path={ARC}
            keyPoints="0;1;1"
            keyTimes="0;0.6;1"
            calcMode="linear"
          />
          <animate
            attributeName="opacity"
            dur="8s"
            begin="0.4s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.04;0.57;0.63;1"
          />
        </g>
      </svg>
    </div>
  );
}
