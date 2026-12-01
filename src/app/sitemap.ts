import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { site } from "@/content/site";
import { teamReady } from "@/lib/team";

const routes = ["", "/founders", "/our-terms", "/investors", ...(teamReady ? ["/team"] : []), "/legal/privacy", "/legal/terms", "/legal/disclaimer"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.config.siteUrl}${path}/`,
    changeFrequency: path.startsWith("/legal") ? "yearly" : "monthly",
    priority: path === "" ? 1 : path === "/founders" ? 0.9 : 0.6,
  }));
}
