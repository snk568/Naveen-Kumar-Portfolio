import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolioData.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
