import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolioData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${portfolioData.siteUrl}/sitemap.xml`,
  };
}
