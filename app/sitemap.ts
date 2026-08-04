import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-08-04");

  return [
    { url: "https://www.glimbaro.com", lastModified: updated, changeFrequency: "monthly", priority: 1 },
    { url: "https://www.glimbaro.com/pest-control", lastModified: updated, changeFrequency: "monthly", priority: 0.9 },
    { url: "https://www.glimbaro.com/guest-house", lastModified: updated, changeFrequency: "monthly", priority: 0.9 },
  ];
}
