import type { Faq as FaqItem } from "@/content/types";

type Props = {
  label: string;
  title: string;
  items: FaqItem[];
  tone?: "dark" | "light";
  id?: string;
};

export default function Faq({ label, title, items, tone = "dark", id = "faq" }: Props) {
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }).replace(/</g, "\\u003c");

  const light = tone === "light";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${light ? "tone-light bg-sheet text-ink" : "tone-light bg-sand"} py-20 md:py-32`}
    >
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="label text-accent">{label}</p>
          <h2 id={`${id}-title`} className={`mt-4 font-display text-step-3 text-navy`}>
            {title}
          </h2>
        </div>
        <div className="col-span-12 border-b border-line lg:col-span-7 lg:col-start-6">
          {items.map((f, i) => (
            <details key={f.q} className="group border-t border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-baseline gap-4 py-5 font-display text-step-1 text-fg [&::-webkit-details-marker]:hidden">
                <span className="label w-6 shrink-0 text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{f.q}</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-step-0 text-fg-muted transition-transform duration-300 ease-brand group-open:rotate-90 group-open:text-accent"
                >
                  →
                </span>
              </summary>
              <p className="max-w-prose pb-6 pl-10 text-fg-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </section>
  );
}
