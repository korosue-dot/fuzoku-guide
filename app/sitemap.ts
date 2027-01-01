import type { MetadataRoute } from "next";
import { getVenues } from "@/lib/venues";

const BASE = "https://fuzoku-guide-six.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { venues } = await getVenues();
  return [
    { url: BASE, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/guide`, changeFrequency: "weekly", priority: 0.8 },
    ...venues
      .filter((v) => !v.isSample)
      .map((v) => ({
        url: `${BASE}/venues/${v.id}`,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
  ];
}
