import type { Metadata } from "next";
import type { Seo } from "@/content/types";
import { site } from "@/content/site";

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
    openGraph: { title: seo.title, description: seo.description, url: path, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [OG_IMAGE.url] },
  };
}

export function organizationJsonLd() {
  const { config, brand, home } = site;
  const sameAs = Object.values(config.social).filter((v): v is string => Boolean(v));
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.entity.legalName ?? brand.name,
    alternateName: brand.shortName,
    url: config.siteUrl,
    logo: `${config.siteUrl}/brand/logo-on-light.png`,
    email: config.emails.general,
    description: home.seo.description,
    ...(config.entity.address ? { address: config.entity.address } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
