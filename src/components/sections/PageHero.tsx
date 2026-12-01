import type { ReactNode } from "react";

type Props = { eyebrow: string; headline: string; sub?: string; actions?: ReactNode };

export default function PageHero({ eyebrow, headline, sub, actions }: Props) {
  return (
    <section className="tone-light bg-paper pb-12 pt-20 md:pb-16 md:pt-28">
      <div className="wrap rise">
        <p className="label text-accent">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-display text-step-5 tracking-[-0.02em] text-navy">{headline}</h1>
        {sub ? <p className="mt-5 max-w-2xl text-step-1 text-fg-muted">{sub}</p> : null}
        {actions ? <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">{actions}</div> : null}
      </div>
    </section>
  );
}
