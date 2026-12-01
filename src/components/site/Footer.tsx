import Logo from "@/components/brand/Logo";
import Link from "next/link";
import { site } from "@/content/site";
import { teamReady } from "@/lib/team";

export default function Footer() {
  const { footer, config, brand } = site;

  const columns = footer.columns.map((col) => ({
    ...col,
    links: col.links.filter((l) => teamReady || l.href !== "/team"),
  }));
  const legal = columns.find((c) => c.title === "Legal")?.links ?? [];
  const primary = columns
    .filter((c) => c.title !== "Legal")
    .flatMap((c) => c.links)
    .filter((l) => !l.href.startsWith("mailto:"));

  const emails = [
    ["Pitch", config.emails.pitch],
    ["Questions", config.emails.general],
  ] as const;
  const socials = [
    { label: "LinkedIn", href: config.social.linkedin },
    { label: "X", href: config.social.x },
    { label: "Instagram", href: config.social.instagram },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href));

  const entity = [config.entity.legalName, config.entity.cin && `CIN ${config.entity.cin}`].filter(Boolean).join(" · ");
  const { address } = config.entity;
  const addressParts = address?.split(/,\s*/) ?? [];
  const addressLines = [addressParts.slice(0, -2).join(", "), addressParts.slice(-2).join(", ")].filter(Boolean);
  const nb = (s: string) => s.replace(/-/g, "‑");

  return (
    <footer className="tone-dark bg-ink">
      <div className="wrap py-12 md:py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-16">
          <div className="max-w-sm">
            <Link href="/" aria-label={`${brand.name}, home`} className="inline-block">
              <Logo className="h-8" />
            </Link>
            <p className="mt-5 text-balance font-display text-step-0 leading-snug text-paper/90">{nb(footer.blurb)}</p>
            {address && (
              <div className="mt-6">
                <p className="label text-mist">Office</p>
                <address className="mt-2 not-italic">
                  <a
                    href={config.entity.mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-step--1 text-paper/85 transition-colors hover:text-accent"
                  >
                    {addressLines.map((line, i) => (
                      <span key={line} className="block">
                        {nb(line)}
                        {i < addressLines.length - 1 && ","}
                      </span>
                    ))}
                  </a>
                </address>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-1 md:justify-end">
                {primary.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="inline-block py-1.5 text-step--1 text-paper/85 transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <dl className="flex flex-col gap-y-1 sm:flex-row sm:flex-wrap sm:gap-x-8 md:justify-end">
              {emails.map(([label, email]) => (
                <div key={email} className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="label text-mist">{label}</dt>
                  <dd>
                    <a
                      href={`mailto:${email}`}
                      className="inline-block py-1.5 font-mono text-step--1 text-paper transition-colors hover:text-accent"
                    >
                      {email}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="rule mt-10 pt-4">
          {entity && <p className="mb-3 max-w-3xl text-step--1 text-mist">{entity}</p>}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="label py-1.5 text-mist">
              © {config.entity.legalName ?? brand.name}
              <span aria-hidden="true"> · </span>
              <span className="whitespace-nowrap">{footer.signoff}</span>
            </p>
            <ul className="flex flex-wrap gap-x-5">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="label inline-block py-1.5 text-mist transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label inline-block py-1.5 text-mist transition-colors hover:text-accent"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
