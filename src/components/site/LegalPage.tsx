import SectionHeader from "@/components/signature/SectionHeader";
import type { LegalBlock, LegalDoc } from "@/content/types";

type Props = Pick<LegalDoc, "title" | "updated" | "intro" | "sections">;

const prose = "max-w-[65ch] space-y-4 text-[17px] leading-[1.7] text-ink";

function Block({ block, n }: { block: LegalBlock; n: number }) {
  if (typeof block === "string") return <p className="break-words">{block}</p>;
  if ("sub" in block) return <h3 className="pt-4 font-medium text-navy">{block.sub}</h3>;
  if ("clauses" in block) {
    return (
      <ol className="space-y-4">
        {block.clauses.map((c, i) => (
          <li key={i} className="grid grid-cols-[3rem_minmax(0,1fr)]">
            <span className="pt-[0.2em] font-mono text-[13px] text-fg-muted">
              {n}.{i + 1}
            </span>
            <span className="break-words">{c}</span>
          </li>
        ))}
      </ol>
    );
  }
  const alpha = "alpha" in block;
  const items = alpha ? block.alpha : block.list;
  const List = alpha ? "ol" : "ul";
  return (
    <List className={`space-y-2 pl-6 marker:text-fg-muted ${alpha ? "list-[lower-alpha]" : "list-disc"}`}>
      {items.map((t, i) => (
        <li key={i} className="break-words pl-1">
          {t}
        </li>
      ))}
    </List>
  );
}

export default function LegalPage({ title, updated, intro, sections }: Props) {
  return (
    <>
      <section className="tone-light bg-paper pb-12 pt-20 md:pt-28">
        <div className="wrap">
          <SectionHeader as="h1" index="L" label="Legal" title={title} />
          <p className="label mt-6 text-fg-muted">Effective and last revised {updated}</p>
        </div>
      </section>
      <section className="tone-light bg-sheet py-16 text-ink md:py-24">
        <div className="wrap grid grid-cols-12 gap-x-6">
          <nav aria-label="Contents" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto pr-3">
              <p className="label text-fg-muted">Contents</p>
              <ol className="mt-4">
                {sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#s${i + 1}`} className="block border-b border-line py-3 text-step--1 text-fg-muted hover:text-ink">
                      {i + 1}. {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="col-span-12 lg:col-span-7 lg:col-start-5">
            {intro && (
              <div className={prose}>
                {intro.map((b, j) => (
                  <Block key={j} block={b} n={0} />
                ))}
              </div>
            )}
            {sections.map((s, i) => (
              <section key={s.heading} className="mt-12 first:mt-0">
                <h2 id={`s${i + 1}`} className="scroll-mt-28 font-display text-step-2 text-navy">
                  <span className="label mb-2 block text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                <div className={`mt-4 ${prose}`}>
                  {s.body.map((b, j) => (
                    <Block key={j} block={b} n={i + 1} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
