"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Stage } from "@/content/types";

type FlapProps = {
  text: string;
  base: number;
  step: number;
  armed: boolean;
  played: boolean;
  tile?: boolean;
};

function Flap({ text, base, step, armed, played, tile = false }: FlapProps) {
  const state = !armed ? "" : played ? "flap-go" : "flap-pre";
  const chars = (word: string, offset: number) =>
    Array.from(word).map((ch, i) => (
      <span
        key={i}
        className={`flap-char ${state} ${tile ? "flap-tile" : ""}`}
        style={{ "--d": `${base + (offset + i) * step}ms` } as CSSProperties}
      >
        {ch}
      </span>
    ));

  if (tile) {
    return (
      <>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true" className="inline-flex whitespace-nowrap">
          {chars(text, 0)}
        </span>
      </>
    );
  }

  const words = text.split(" ");
  const starts = words.map((_, wi) => words.slice(0, wi).reduce((n, w) => n + w.length + 1, 0));
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <span key={wi} className="inline-block whitespace-nowrap">
            {chars(w, starts[wi])}
            {wi < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </>
  );
}

export default function DepartureBoard({ stages }: { stages: Stage[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setArmed(true);
        if (e.isIntersecting) {
          setPlayed(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const th = "label px-4 py-3 text-left font-normal text-mist";
  const hasTiming = stages.some((s) => s.timing);

  return (
    <div ref={ref} className="tone-dark overflow-hidden rounded-[6px] border border-hairline bg-ink-2">
      <div className="flex items-center justify-between border-b border-hairline px-4 py-3 md:px-6">
        <p className="label text-paper">Stages</p>
        <p className="label text-mist">{String(stages.length).padStart(2, "0")} stages</p>
      </div>
      <table className="block w-full border-collapse text-left md:table" role="table">
        <caption className="sr-only">Stages from first pitch to first cheque</caption>
        <thead className="sr-only md:not-sr-only md:table-header-group" role="rowgroup">
          <tr role="row" className="md:table-row">
            <th role="columnheader" scope="col" className={`${th} md:pl-6`}>
              Code
            </th>
            <th role="columnheader" scope="col" className={th}>
              Stage
            </th>
            {hasTiming && (
              <th role="columnheader" scope="col" className={th}>
                When
              </th>
            )}
            <th role="columnheader" scope="col" className={`${th} md:pr-6`}>
              Note
            </th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group" role="rowgroup">
          {stages.map((s, i) => (
            <tr
              key={s.code}
              role="row"
              className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 border-t border-hairline px-4 py-5 md:table-row md:px-0 md:py-0"
            >
              <td role="cell" className="col-start-1 row-start-1 md:table-cell md:py-5 md:pr-4 md:pl-6 md:align-middle">
                <span className="flex items-center gap-3 font-mono text-step-0 text-paper">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-gold" : "border border-mist/70"}`}
                  />
                  <Flap text={s.code} tile base={i * 140} step={45} armed={armed} played={played} />
                </span>
              </td>
              <td
                role="cell"
                className="col-start-2 row-start-1 font-display text-step-1 text-paper md:table-cell md:px-4 md:py-5 md:align-middle"
              >
                <Flap text={s.name} base={i * 140 + 120} step={22} armed={armed} played={played} />
              </td>
              {hasTiming && (
                <td
                  role="cell"
                  className="label col-start-2 row-start-2 text-gold empty:hidden md:table-cell md:px-4 md:py-5 md:align-middle md:empty:table-cell"
                >
                  {s.timing ?? ""}
                </td>
              )}
              <td
                role="cell"
                className="col-start-2 row-start-3 mt-1 max-w-prose text-step--1 text-mist md:table-cell md:py-5 md:pr-6 md:pl-4 md:align-middle md:text-step-0"
              >
                {s.body}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
