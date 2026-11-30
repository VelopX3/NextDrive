import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { landingPages } from "@/lib/landing";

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
  ];
}
