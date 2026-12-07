import Image from "next/image";
import { site } from "@/content/site";
import type { TeamMember } from "@/content/types";
import { btnText, confirmed } from "@/lib/styles";
import Reveal from "@/components/ui/Reveal";

function Portrait({ m, className }: { m: TeamMember; className: string }) {
  return m.photo ? (
    <div className={`relative aspect-[4/5] shrink-0 overflow-hidden bg-sand ${className}`}>
      <Image src={m.photo} alt={m.name} fill sizes="(min-width: 768px) 260px, 40vw" className="object-cover grayscale contrast-[1.05] transition-[filter] duration-500 ease-brand group-hover:grayscale-0 group-focus-within:grayscale-0 motion-reduce:transition-none" />
    </div>
  ) : (
    <div aria-hidden="true" className={`flex aspect-[4/5] shrink-0 items-center justify-center border border-line bg-sand font-display text-step-3 text-navy ${className}`}>
      {m.initials}
    </div>
  );
}

type Company = (typeof site.partnersBacked.companies)[number];
type CompanyLogo = NonNullable<Company["logo"]>;

const fade = "transition-opacity duration-300 ease-brand motion-reduce:transition-none";

function CompanyMark({
  name,
  url,
  logo,
  tabbable = true,
}: {
  name: string;
  url: string | null;
  logo: CompanyLogo;
  tabbable?: boolean;
}) {
  const mask = `url(${logo.src}) center / contain no-repeat`;
  const height = Math.round(Math.sqrt(4200 / (logo.width / logo.height)) * (logo.scale ?? 1));
  const art = (
    <span className="relative block max-w-full" style={{ height, aspectRatio: `${logo.width} / ${logo.height}` }}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 bg-navy group-hover:opacity-0 group-focus-visible:opacity-0 ${fade}`}
        style={{ WebkitMask: mask, mask }}
      />
      <Image
        src={logo.src}
        alt=""
        fill
        sizes="240px"
        className={`object-contain opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 ${fade}`}
      />
    </span>
  );
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} (opens in a new tab)`}
      tabIndex={tabbable ? undefined : -1}
      className="group inline-block max-w-full"
    >
      {art}
    </a>
  ) : (
    <span role="img" aria-label={name} className="group inline-block max-w-full">
      {art}
    </span>
  );
}

function Contacts({ m }: { m: TeamMember }) {
  if (!m.email && !m.linkedin) return null;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-6">
      {m.email && (
        <a
          href={`mailto:${m.email}`}
          className="inline-block max-w-full border-b border-fg/40 py-3 pb-0.5 font-mono text-[13px] leading-snug text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          {m.email.split("@")[0]}@<wbr />
          {m.email.split("@")[1]}
        </a>
      )}
      {m.linkedin && (
        <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className={btnText}>
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

export default function TeamSection({ className = "bg-sheet" }: { className?: string }) {
  const { teamSection } = site.home;
  const members = site.team.members.filter((m) => confirmed(m.name));
  const founders = members.filter((m) => m.role === "Founder");
  const others = members.filter((m) => m.role !== "Founder");
  const backed = site.partnersBacked;
  if (members.length === 0) return null;

  return (
    <section id="team" className={`tone-light scroll-mt-16 py-16 md:py-24 ${className}`}>
      <div className="wrap">
        <div className="rule flex flex-wrap items-baseline justify-between gap-4 pt-5">
          <p className="label text-fg-muted">{teamSection.label}</p>
          <h2 className="font-display text-step-3 text-navy">{teamSection.title}</h2>
        </div>
        <p className="mt-10 max-w-[18ch] whitespace-pre-line font-display text-step-4 leading-[1.1] text-navy md:mt-14">{teamSection.lead}</p>

        <ul className="mt-10 grid gap-x-12 gap-y-12 md:mt-14 lg:grid-cols-2">
          {founders.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.08} className="group flex flex-col gap-6 sm:flex-row sm:items-end">
              <Portrait m={m} className="w-full max-w-[16rem] sm:w-56" />
              <div className="min-w-0">
                {m.quote && <p className="font-display text-step-2 leading-[1.25] text-navy">“{m.quote}”</p>}
                <h3 className={`font-display text-step-1 text-fg ${m.quote ? "mt-5" : ""}`}>{m.name}</h3>
                <p className="label mt-1 text-accent">{m.role}</p>
                <Contacts m={m} />
              </div>
            </Reveal>
          ))}
        </ul>

        {others.length > 0 && (
          <ul className="mt-14 border-t border-line pt-10 md:mt-16">
            {others.map((m) => (
              <Reveal as="li" key={m.name} className="group flex items-center gap-6">
                <Portrait m={m} className="w-28 sm:w-32" />
                <div className="min-w-0">
                  {m.quote && <p className="mb-3 max-w-2xl font-display text-step-1 text-navy">“{m.quote}”</p>}
                  <h3 className="font-display text-step-2 text-fg">{m.name}</h3>
                  <p className="label mt-1 text-accent">{m.role}</p>
                  <Contacts m={m} />
                </div>
              </Reveal>
            ))}
          </ul>
        )}

        {backed.companies.length > 0 && (
          <div className="marquee mt-16 [--marquee-gap:3rem] md:mt-20 md:[--marquee-gap:4.5rem]">
            <div className="rule flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pt-5">
              <p className="label text-fg-muted">{backed.label}</p>
              <p className="text-step--1 text-fg-muted">{backed.note}</p>
            </div>
            <div className="marquee-viewport mt-8">
              <div className="marquee-track">
                {[0, 1, 2].map((copy) => (
                  <ul key={copy} className="marquee-set" aria-hidden={copy > 0 || undefined}>
                    {backed.companies.map((c) => (
                      <li key={c.name} className="flex shrink-0 flex-col items-start gap-2">
                        <div className="flex min-h-14 items-center">
                          {c.logo ? (
                            <CompanyMark name={c.name} url={c.url} logo={c.logo} tabbable={copy === 0} />
                          ) : (
                            <span className="font-display text-step-1 leading-none whitespace-nowrap text-navy">{c.name}</span>
                          )}
                        </div>
                        {c.sectors && c.sectors.length > 0 && (
                          <p className="label text-fg-muted">
                            {c.sectors.map((s, i) => (
                              <span key={s} className="block whitespace-nowrap">
                                {i > 0 && <span className="sr-only">, </span>}
                                {s}
                              </span>
                            ))}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
