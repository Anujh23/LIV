import Link from "next/link";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { btnPrimary, btnText } from "@/lib/styles";
import BoardingPass from "@/components/signature/BoardingPass";
import DepartureBoard from "@/components/signature/DepartureBoard";
import PageHero from "@/components/sections/PageHero";
import Collage from "@/components/sections/Collage";
import Faq from "@/components/sections/Faq";
import TeamSection from "@/components/sections/TeamSection";
import LeadForm from "@/components/forms/LeadForm";

const f = site.founders;
const { config } = site;

export const metadata = pageMeta(f.seo, "/founders");

export default function FoundersPage() {
  const meta = [
    config.responseDays ? { label: "Reply", value: `${config.responseDays} days` } : null,
    config.chequeSize ? { label: "Cheque", value: config.chequeSize } : null,
    { label: "Stage", value: "Idea → Pre-seed → Seed" },
    { label: "Send", value: "A deck or one line" },
  ].filter((m): m is { label: string; value: string } => m !== null);

  return (
    <>
      <PageHero
        eyebrow={f.hero.eyebrow}
        headline={f.hero.headline}
        sub={f.hero.sub}
        actions={
          <>
            <Link href="#pitch" className={btnPrimary}>
              Pitch us <span aria-hidden="true">→</span>
            </Link>
            <Link href={f.hero.termsLink.href} className={btnText}>
              {f.hero.termsLink.label} <span aria-hidden="true">→</span>
            </Link>
          </>
        }
      />

      <section className="tone-light bg-paper pb-16 md:pb-20">
        <div className="wrap">
          <p className="label rule pt-5 text-fg-muted">WHAT YOU GET</p>
          <div className="mt-6 md:mt-8">
            <Collage tiles={f.getTiles} />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="tone-light scroll-mt-16 bg-sand py-16 md:py-20">
        <div className="wrap">
          <div className="rule flex flex-wrap items-baseline justify-between gap-4 pt-5">
            <p className="label text-fg-muted">{f.howItWorks.label}</p>
            <h2 className="font-display text-step-3 text-navy">{f.howItWorks.title}</h2>
          </div>
          <div className="mt-8 md:mt-10">
            <DepartureBoard stages={f.howItWorks.stages} />
          </div>
        </div>
      </section>

      <TeamSection />

      <section id="pitch" className="tone-light scroll-mt-16 bg-paper py-16 md:py-24">
        <div className="wrap">
          <BoardingPass title={f.form.title} routeFrom="YOU" routeTo="LIV" meta={meta}>
            <p className="mb-10 max-w-prose text-fg-muted">{f.form.intro}</p>
            <LeadForm copy={f.form} accessKey={config.web3formsKeys.pitch} to={config.emails.pitch} subject="New pitch via lightinfusionventure.com" />
          </BoardingPass>
        </div>
      </section>

      <Faq label={f.faq.label} title={f.faq.title} items={f.faq.items} tone="light" />
    </>
  );
}
