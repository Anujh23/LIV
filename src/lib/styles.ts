export const btnPrimary =
  "inline-flex min-h-11 items-center gap-3 bg-gold px-6 py-3 font-mono text-[12px] uppercase tracking-[0.08em] text-ink transition-colors duration-200 hover:bg-amber";

export const btnText =
  "inline-flex min-h-11 items-center gap-2 border-b border-fg/40 pb-0.5 font-mono text-[12px] uppercase tracking-[0.08em] text-fg transition-colors duration-200 hover:border-accent hover:text-accent";

export const confirmed = (s: string | null | undefined): s is string => Boolean(s) && !s!.trim().startsWith("TODO(");

export const pad = {
  dense: "py-16 md:py-20",
  mid: "py-20 md:py-28",
  airy: "py-24 md:py-36",
};
