import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import BoardingPass from "@/components/signature/BoardingPass";
import PageHero from "@/components/sections/PageHero";
import LeadForm from "@/components/forms/LeadForm";

const v = site.investors;
const { config } = site;

export const metadata = pageMeta(v.seo, "/investors");

export default function InvestorsPage() {
  const meta = [
    { label: "Mode", value: "Deal by deal" },
    { label: "You invest", value: "Directly in the company" },
    config.responseDays ? { label: "Reply", value: `${config.responseDays} days` } : null,
  ].filter((m): m is { label: string; value: string } => m !== null);

  return (
    <>
      <PageHero eyebrow={v.hero.eyebrow} headline={v.hero.headline} sub={v.hero.sub} />



      <section id="interest" className="tone-light scroll-mt-16 bg-sand py-16 md:py-24">
        <div className="wrap">
          <BoardingPass title={v.form.title} routeFrom="YOU" routeTo="LIV" meta={meta}>
            <p className="mb-10 max-w-prose text-fg-muted">{v.form.intro}</p>
            <LeadForm copy={v.form} accessKey={config.web3formsKeys.investor} to={config.emails.investor} subject="Co-investor interest via lightinfusionventure.com" />
          </BoardingPass>
        </div>
      </section>
    </>
  );
}
