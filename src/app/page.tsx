import Link from "next/link";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { btnPrimary, btnText } from "@/lib/styles";
import SkyHero from "@/components/signature/SkyHero";
import Reveal from "@/components/ui/Reveal";
import Collage from "@/components/sections/Collage";
import TeamSection from "@/components/sections/TeamSection";

export const metadata = pageMeta(site.home.seo, "/");

function keepHyphens(text: string) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    part.includes("-") ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function Home() {
  const { hero, collage, closing } = site.home;

  return (
    <>
      <section className="relative isolate overflow-hidden tone-light bg-paper pb-20 pt-24 md:pb-28 md:pt-32">
        <SkyHero tone="light" className="-z-10" />
        <div className="wrap grid grid-cols-12 gap-x-6">
          <p className="rise label col-span-12 text-accent">{hero.eyebrow}</p>
          <h1
            className="rise col-span-12 mt-6 font-display text-step-5 tracking-[-0.02em] text-navy lg:col-span-11"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            {hero.headline.split("\n").map((line, i) => (
              <span key={i} className="block">
                {i > 0 && " "}
                {keepHyphens(line)}
              </span>
            ))}
          </h1>
          <p
            className="rise col-span-12 mt-6 text-step-1 text-fg-muted md:col-span-8 lg:col-span-6"
            style={{ "--d": "160ms" } as React.CSSProperties}
          >
            {keepHyphens(hero.sub)}
          </p>
          <div
            className="rise col-span-12 mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={{ "--d": "240ms" } as React.CSSProperties}
          >
            <Link href={hero.primaryCta.href} className={btnPrimary}>
              {hero.primaryCta.label} <span aria-hidden="true">→</span>
            </Link>
            <Link href={hero.secondaryCta.href} className={btnText}>
              {hero.secondaryCta.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="tone-light bg-paper pb-16 md:pb-24">
        <div className="wrap">
          <p className="label rule pt-5 text-fg-muted">{collage.label}</p>
          <div className="mt-6 md:mt-8">
            <Collage tiles={collage.tiles} />
          </div>
        </div>
      </section>

      <TeamSection />

      <section className="relative overflow-hidden tone-light bg-paper pt-20 md:pt-28">
        <div className="wrap">
          <Reveal className="rule max-w-3xl pt-5">
            <h2 className="font-display text-step-4 text-navy">{closing.founders.title}</h2>
            <p className="mt-4 max-w-prose text-step-1 text-fg-muted">{closing.founders.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href={closing.founders.cta.href} className={btnPrimary}>
                {closing.founders.cta.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
        <div aria-hidden="true" className="relative mt-20 h-28 md:h-40">
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(255_138_61/0.18),rgb(255_200_107/0.08)_45%,transparent)]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gold/40" />
        </div>
      </section>
    </>
  );
}
