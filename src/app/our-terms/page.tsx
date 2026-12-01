import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { btnText } from "@/lib/styles";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";

const t = site.ourTerms;
const { config } = site;

export const metadata = pageMeta(t.seo, "/our-terms");

function rowValue(r: (typeof t.glance.rows)[number]): string | null {
  if (r.source === "chequeSize") return config.chequeSize;
  if (r.source === "responseDays") return config.responseDays ? `We aim to reply within ${config.responseDays} days of the first chat.` : null;
  return r.value;
}

export default function OurTermsPage() {
  const rows = t.glance.rows.map((r) => ({ term: r.term, value: rowValue(r) })).filter((r) => r.value);
  const docs = [
    { label: "Sample term sheet (illustrative)", href: t.documents.termSheetUrl },
    { label: "Sample shareholders' agreement (illustrative)", href: t.documents.shaUrl },
  ].filter((d): d is { label: string; href: string } => Boolean(d.href));

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} headline={t.hero.headline} sub={t.hero.sub} />

      <section className="tone-light bg-sand py-16 text-ink md:py-20">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-8">
          <div className="col-span-12 lg:col-span-4">
            <p className="label text-fg-muted">{t.glance.label}</p>
            <h2 className="mt-3 font-display text-step-3 text-navy">{t.glance.title}</h2>
          </div>
          <Reveal className="col-span-12 lg:col-span-8">
            <div className="border border-line bg-paper-2">
              <div className="border-b border-line px-5 py-3 md:px-8">
                <p className="label text-fg-muted">Not a term sheet · Not an offer</p>
              </div>
              <dl className="divide-y divide-line px-5 md:px-8">
                {rows.map((r) => (
                  <div key={r.term} className="grid grid-cols-12 gap-x-4 py-5">
                    <dt className="label col-span-12 pt-0.5 text-ink md:col-span-4">{r.term}</dt>
                    <dd className="col-span-12 mt-2 text-ink md:col-span-8 md:mt-0">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="tone-light bg-sheet py-16 md:py-24">
        <div className="wrap">
          <div className="rule flex flex-wrap items-baseline justify-between gap-4 pt-5">
            <p className="label text-fg-muted">{t.glossary.label}</p>
            <h2 className="font-display text-step-3 text-navy">{t.glossary.title}</h2>
          </div>
          <dl className="mt-10 grid gap-x-12 md:mt-12 md:grid-cols-2">
            {t.glossary.items.map((g) => (
              <Reveal key={g.term} className="border-t border-line py-6">
                <dt className="font-display text-step-2 text-fg">{g.term}</dt>
                <dd className="mt-2 max-w-prose text-fg-muted">{g.meaning}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {docs.length > 0 && (
        <section className="tone-light bg-sand py-14 text-ink md:py-16">
          <div className="wrap flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-fg-muted">{t.documents.label}</p>
              <h2 className="mt-3 font-display text-step-3 text-navy">{t.documents.title}</h2>
              <p className="mt-3 text-fg-muted">{t.documents.body}</p>
            </div>
            <ul className="space-y-3">
              {docs.map((d) => (
                <li key={d.href}>
                  <a href={d.href} download className={btnText}>
                    {d.label} <span aria-hidden="true">↓</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

    </>
  );
}
