import type { Metadata } from "next";
import type { Seo } from "@/content/types";
import { site } from "@/content/site";
import { confirmed } from "@/lib/styles";

export const OG_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Light Infusion Ventures: We back the idea everyone else calls crazy. Venture capital and startup accelerator for first-time founders.",
};

export function pageMeta(seo: Seo, path: string): Metadata {
  const hasBrand = seo.title.toLowerCase().includes(site.brand.shortName.toLowerCase());
  return {
    title: hasBrand ? { absolute: seo.title } : seo.title,
    description: seo.description,
    alternates: { canonical: path },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { type: "website", siteName: site.brand.name, locale: "en_IN", title: seo.title, description: seo.description, url: path, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [OG_IMAGE.url] },
  };
}

export function siteJsonLd() {
  const { config, brand, home } = site;
  const sameAs = Object.values(config.social).filter((v): v is string => Boolean(v));
  const a = config.entity.address?.match(/^(.+), ([^,]+), ([^,]+) (\d{6})$/);
  const address = a
    ? { "@type": "PostalAddress", streetAddress: a[1], addressLocality: a[2], addressRegion: a[3], postalCode: a[4], addressCountry: "IN" }
    : config.entity.address;
  const founder = site.team.members
    .filter((m) => m.role === "Founder" && confirmed(m.name))
    .map((m) => ({ "@type": "Person", name: m.name, ...(m.linkedin ? { sameAs: m.linkedin } : {}) }));
  const organization = {
    "@type": "Organization",
    name: config.entity.legalName ?? brand.name,
    alternateName: brand.shortName,
    url: config.siteUrl,
    logo: `${config.siteUrl}/brand/logo-on-light.png`,
    email: config.emails.general,
    description: home.seo.description,
    ...(address ? { address } : {}),
    ...(founder.length ? { founder } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
  const website = { "@type": "WebSite", name: brand.name, alternateName: brand.shortName, url: `${config.siteUrl}/` };
  const data = { "@context": "https://schema.org", "@graph": [organization, website] };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
