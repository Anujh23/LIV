import Image from "next/image";
import { notFound } from "next/navigation";
import { teamReady } from "@/lib/team";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { btnText, confirmed } from "@/lib/styles";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";

const t = site.team;

export const metadata = pageMeta(t.seo, "/team");

export default function TeamPage() {
  if (!teamReady) notFound();
  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} headline={t.hero.headline} sub={t.hero.sub} />

      <section className="tone-light bg-sand py-16 md:py-24">
        <div className="wrap">
          <div className="border-b border-line">
          {t.members.map((m) => (
            <Reveal key={m.name} as="article" className="grid grid-cols-12 items-start gap-x-6 border-t border-line py-10 md:py-14">
              <div className="col-span-5 sm:col-span-3 lg:col-span-2">
                {m.photo ? (
                  <div className="relative aspect-[4/5] w-full overflow-hidden after:absolute after:inset-0 after:bg-navy/25 after:mix-blend-multiply">
                    <Image src={m.photo} alt={m.name} fill sizes="200px" className="object-cover grayscale contrast-[1.05]" />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex aspect-[4/5] w-full items-center justify-center border border-line bg-ink font-display text-step-4 text-paper"
                  >
                    {m.initials}
                  </div>
                )}
              </div>
              <div className="col-span-12 mt-6 sm:col-span-9 sm:mt-0 lg:col-span-4">
                <h2 className="font-display text-step-3 text-fg">{m.name}</h2>
                {confirmed(m.role) && <p className="label mt-2 text-accent">{m.role}</p>}
                {m.background.filter(confirmed).length > 0 && (
                  <p className="mt-5 font-mono text-step--1 text-fg-muted">
                    {m.background.filter(confirmed).map((b, i) => (
                      <span key={b}>
                        {i > 0 && (
                          <span aria-hidden="true" className="px-2">
                            /
                          </span>
                        )}
                        {b}
                      </span>
                    ))}
                  </p>
                )}
              </div>
              <div className="col-span-12 mt-6 lg:col-span-5 lg:col-start-8 lg:mt-0">
                {confirmed(m.bio) && <p className="max-w-prose text-fg-muted">{m.bio}</p>}
                {m.linkedin && (
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className={`${btnText} mt-4`}>
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
          </div>
        </div>
      </section>

      {t.hiringNote && (
        <section className="tone-light bg-sheet py-12 text-ink">
          <div className="wrap">
            <p className="max-w-prose font-display text-step-1">{t.hiringNote}</p>
          </div>
        </section>
      )}
    </>
  );
}
