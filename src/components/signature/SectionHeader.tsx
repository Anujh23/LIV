import type { ElementType } from "react";

type Props = {
  index: string;
  label: string;
  title: string;
  intro?: string;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
};

export default function SectionHeader({ index, label, title, intro, tone = "light", as = "h2" }: Props) {
  const Heading = as as ElementType;
  const size = as === "h1" ? "text-step-5" : "text-step-4";
  return (
    <header className={`${tone === "light" ? "tone-light" : "tone-dark"} rule grid grid-cols-12 gap-x-6 gap-y-6 pt-5`}>
      <p className="label col-span-12 flex gap-3 text-fg-muted md:col-span-3 lg:col-span-2">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true">/</span>
        <span>{label}</span>
      </p>
      <Heading className={`font-display ${size} col-span-12 tracking-[-0.015em] text-fg md:col-span-9 lg:col-span-6`}>
        {title}
      </Heading>
      {intro ? (
        <p className="col-span-12 max-w-prose text-fg-muted md:col-span-8 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-end">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
