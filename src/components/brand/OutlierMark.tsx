const W = 520;
const H = 260;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rnd = mulberry32(42);
const CROWD = Array.from({ length: 34 }, () => {
  const t = rnd();
  const x = Math.max(12, 20 + t * 300 + (rnd() - 0.5) * 70);
  const y = 200 - t * 70 + (rnd() - 0.5) * 60;
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, r: 3 + Math.round(rnd() * 2 * 10) / 10 };
});

export default function OutlierMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" focusable="false">
      {CROWD.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#9AA3BF" opacity={0.55} />
      ))}
      <circle cx={440} cy={62} r={26} fill="none" stroke="#D4A142" strokeWidth={1.25} opacity={0.7} />
      <circle cx={440} cy={62} r={9} fill="#D4A142" />
    </svg>
  );
}
