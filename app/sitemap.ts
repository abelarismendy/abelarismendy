import type { MetadataRoute } from "next";
import { caseSlugs, getCaseStudy } from "@/lib/case-studies";
import { siteConfig } from "@/lib/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, changeFrequency: "monthly", priority: 1 },
    ...caseSlugs
      .filter((slug) => getCaseStudy(slug).indexable)
      .map((slug) => ({
        url: `${siteConfig.url}/work/${slug}/`,
        changeFrequency: "monthly" as const,
        priority: 0.8
      }))
  ];
}
