import type { ReactNode } from "react";

type Props = {
  title: string;
  routeFrom: string;
  routeTo: string;
  meta: { label: string; value: string }[];
  children: ReactNode;
  tone?: "dark" | "light";
};

export default function BoardingPass({ title, routeFrom, routeTo, meta, children, tone = "light" }: Props) {
  return (
    <div className={`pass ${tone === "light" ? "tone-light" : "tone-dark"}`} data-tone={tone}>
      <aside className="pass-stub p-5 pb-7 md:p-7 md:pr-9">
        <div className="flex items-center gap-3 font-mono text-step-2 tracking-[0.04em] text-fg md:flex-col md:items-start md:gap-1">
          <span>{routeFrom}</span>
          <svg
            viewBox="0 0 48 8"
            className="h-2 w-12 shrink-0 text-accent md:my-3 md:ml-1 md:rotate-90"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0 4 H44" stroke="currentColor" strokeWidth="1" fill="none" />
            <path d="M40 1 L46 4 L40 7" stroke="currentColor" strokeWidth="1" fill="none" />
          </svg>
          <span>{routeTo}</span>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-1">
          {meta.map((m) => (
            <div key={m.label} className="rule pt-2">
              <dt className="label text-fg-muted">{m.label}</dt>
              <dd className="mt-1 font-mono text-step--1 tabular-nums text-fg">{m.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
      <div className="pass-main p-5 pt-8 md:p-9 md:pl-11">
        <h2 className="font-display text-step-3 tracking-[-0.01em] text-fg">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
