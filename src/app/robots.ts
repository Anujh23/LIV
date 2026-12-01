import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.config.siteUrl}/sitemap.xml`,
    host: site.config.siteUrl,
  };
}
