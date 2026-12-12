import type { MetadataRoute } from "next";
import { CONDITION_PAGES } from "@/lib/conditions";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/homecare`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/tentang`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/kondisi`, changeFrequency: "monthly", priority: 0.9 },
    ...CONDITION_PAGES.filter((c) => c.published).map((c) => ({
      url: `${SITE_URL}/kondisi/${c.slug}`,
      lastModified: c.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
