import Image from "next/image";
import type { Site } from "@/content/types";
import FlyingMark from "@/components/brand/FlyingMark";
import OutlierMark from "@/components/brand/OutlierMark";
import Reveal from "@/components/ui/Reveal";

type Tile = Site["home"]["collage"]["tiles"][number];

const TEXT_TONES = {
  navy: { box: "bg-navy text-paper", label: "text-gold" },
  gold: { box: "bg-gold text-ink", label: "text-ink/70" },
  sand: { box: "bg-sand text-navy", label: "text-accent" },
  ink: { box: "bg-ink text-paper", label: "text-gold" },
} as const;

function Fallback({ kind }: { kind: "eagle" | "outlier" | "path" }) {
  if (kind === "eagle")
    return (
      <div aria-hidden="true" className="mark-host mark-lively flex h-full w-full items-center justify-center bg-sand">
        <FlyingMark tone="light" className="h-auto max-h-[55%] w-3/4" />
      </div>
    );
  if (kind === "outlier")
    return (
      <div aria-hidden="true" className="flex h-full w-full items-center justify-center bg-sheet p-6">
        <OutlierMark className="w-full max-w-sm" />
      </div>
    );
  return (
    <div aria-hidden="true" className="h-full w-full bg-navy">
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <path d="M -10 220 C 120 210 210 150 270 100 S 360 30 420 20" fill="none" stroke="#D4A142" strokeWidth="1.5" />
        <circle cx="185" cy="170" r="4" fill="#012251" stroke="#D4A142" />
        <circle cx="300" cy="78" r="4" fill="#012251" stroke="#D4A142" />
        <text x="197" y="190" fill="#9AA3BF" fontSize="10" letterSpacing="1" style={{ fontFamily: "var(--font-mono)" }}>
          PRE-SEED
        </text>
        <text x="312" y="98" fill="#9AA3BF" fontSize="10" letterSpacing="1" style={{ fontFamily: "var(--font-mono)" }}>
          SEED
        </text>
      </svg>
    </div>
  );
}

export default function Collage({ tiles }: { tiles: Tile[] }) {
  return (
    <ul className="grid grid-flow-dense auto-rows-[minmax(150px,auto)] grid-cols-2 gap-2 md:auto-rows-[minmax(200px,auto)] md:grid-cols-3 md:gap-3">
      {tiles.map((t, i) => {
        const span = t.tall ? "row-span-2" : "";
        if (t.kind === "photo") {
          return (
            <Reveal as="li" key={i} delay={(i % 3) * 0.05} className={`relative overflow-hidden ${span}`}>
              {t.src ? (
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover grayscale contrast-[1.05]"
                />
              ) : (
                <Fallback kind={t.fallback} />
              )}
            </Reveal>
          );
        }
        const tone = TEXT_TONES[t.tone];
        const big = t.text.length <= 32;
        return (
          <Reveal
            as="li"
            key={i}
            delay={(i % 3) * 0.05}
            className={`flex flex-col justify-end p-5 md:p-7 ${tone.box} ${span}`}
          >
            {t.label && <p className={`label mb-3 ${tone.label}`}>{t.label}</p>}
            <p className={`font-display leading-[1.15] ${big ? "text-step-1 md:text-step-3" : "text-[1.0625rem] md:text-step-2"}`}>{t.text}</p>
          </Reveal>
        );
      })}
    </ul>
  );
}
