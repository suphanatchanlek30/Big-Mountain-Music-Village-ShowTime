import type { MetadataRoute } from "next";
import { ARTIST_LIST } from "@/lib/artists";
import { STAGES, type DayId } from "@/data/lineup";

const SITE_URL = "https://big-mountain-music-village-showtime.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/artists`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/map`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/showtime/sat`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/showtime/sun`, changeFrequency: "weekly", priority: 0.9 },
  ];

  const artistPages: MetadataRoute.Sitemap = ARTIST_LIST.map((artist) => ({
    url: `${SITE_URL}/artists/${encodeURIComponent(artist.slug)}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const stagePages: MetadataRoute.Sitemap = STAGES.flatMap((stage) =>
    (["sat", "sun"] as DayId[]).map((day) => ({
      url: `${SITE_URL}/stages/${stage.id}/${day}`,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
  );

  return [...corePages, ...artistPages, ...stagePages];
}
