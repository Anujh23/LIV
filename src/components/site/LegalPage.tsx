import SectionHeader from "@/components/signature/SectionHeader";

type Props = {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
};

export default function LegalPage({ title, updated, sections }: Props) {
  return (
    <>
      <section className="tone-light bg-paper pb-12 pt-20 md:pt-28">
        <div className="wrap">
          <SectionHeader as="h1" index="L" label="Legal" title={title} />
          <p className="label mt-6 text-fg-muted">Updated {updated}</p>
        </div>
      </section>
      <section className="tone-light bg-sheet py-16 text-ink md:py-24">
        <div className="wrap grid grid-cols-12 gap-x-6">
          <nav aria-label="Contents" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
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
            {sections.map((s, i) => (
              <section key={s.heading} className="mt-12 first:mt-0">
                <h2 id={`s${i + 1}`} className="scroll-mt-28 font-display text-step-2 text-navy">
                  <span className="label mb-2 block text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                <div className="mt-4 max-w-[65ch] space-y-4 text-[17px] leading-[1.7] text-ink">
                  {s.body.map((p, j) => (
                    <p key={j}>{p}</p>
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
