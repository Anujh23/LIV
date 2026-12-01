import type { NumberedItem } from "@/content/types";
import Reveal from "@/components/ui/Reveal";

export default function NumberedList({ items }: { items: NumberedItem[]; section?: string }) {
  return (
    <ol className="mt-12 border-t border-line md:mt-16">
      {items.map((it) => (
        <Reveal as="li" key={it.title} className="grid grid-cols-12 gap-x-6 border-b border-line py-8 md:py-10">
          <p className="label col-span-12 md:col-span-2 md:pt-2">
            <span className="text-fg-muted">{it.label}</span>
          </p>
          <h3 className="col-span-12 mt-3 font-display text-step-2 text-fg md:col-span-5 md:mt-0">{it.title}</h3>
          <div className="col-span-12 mt-3 md:col-span-5 md:mt-0">
            <p className="text-fg-muted">{it.body}</p>
            {it.specifics?.length ? (
              <ul className="mt-4 space-y-1.5 font-mono text-step--1 text-fg/80">
                {it.specifics.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span aria-hidden="true" className="text-fg-muted">
                      –
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
