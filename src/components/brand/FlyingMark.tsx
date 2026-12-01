import { MARK_PATHS, MARK_VIEWBOX } from "./markPaths";

type Props = {
  tone?: "dark" | "light";
  animated?: boolean;
  className?: string;
  title?: string;
};

export default function FlyingMark({ tone = "dark", animated = true, className = "", title }: Props) {
  const ink = tone === "dark" ? "#F5F3EE" : "#012251";
  const c = (name: string) => (animated ? name : undefined);
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      width={475}
      height={500}
      className={`mark ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <g className={c("mark-glide")}>
        <g className={c("mark-wing-hover")}>
          <g className={c("mark-wing")}>
            <path d={MARK_PATHS.feather} fill="#D4A142" />
            <path d={MARK_PATHS.wing} fill={ink} />
          </g>
        </g>
        <path d={MARK_PATHS.head} fill={ink} fillRule="evenodd" />
        <path d={MARK_PATHS.body} fill={ink} />
        <g className={c("mark-tail")}>
          <path d={MARK_PATHS.tail} fill={ink} />
        </g>
      </g>
    </svg>
  );
}
