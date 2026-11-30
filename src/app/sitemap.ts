import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { landingPages } from "@/lib/landing";
import { guides } from "@/lib/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...landingPages.map((p) => ({
      url: `${site.url}/${p.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/contact/`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/guides/`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...guides.map((g) => ({
      url: `${site.url}/guides/${g.slug}/`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
