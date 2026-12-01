import FlyingMark from "./FlyingMark";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "./markPaths";

type Props = {
  tone?: "dark" | "light";
  animated?: boolean;
  className?: string;
};

export default function Logo({ tone = "dark", animated = false, className = "h-9" }: Props) {
  const ink = tone === "dark" ? "#F5F3EE" : "#012251";
  return (
    <span className={`inline-flex items-center ${className}`}>
      <FlyingMark tone={tone} animated={animated} className="h-full w-auto" />
      <svg
        viewBox={WORDMARK_VIEWBOX.replace(/^0 0 (\d+)/, (_, w) => `-72 0 ${Number(w) + 72}`)}
        width={Number(WORDMARK_VIEWBOX.split(" ")[2]) + 72}
        height={500}
        aria-hidden="true"
        focusable="false"
        className="h-full w-auto"
      >
        <path d={WORDMARK_PATH} fill={ink} />
      </svg>
    </span>
  );
}
