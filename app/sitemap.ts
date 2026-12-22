import type { MetadataRoute } from "next";

import { portfolioProjects } from "@/content";
import { INSIGHTS_ARTICLES } from "@/content/insights";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/case-studies`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/insights`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/lab`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = portfolioProjects.map(
    (project) => ({
      url: `${siteUrl}${project.route}`,
      lastModified,
      changeFrequency: "monthly",
      priority: project.tier === "flagship" ? 0.9 : 0.7,
    }),
  );

  const insightRoutes: MetadataRoute.Sitemap = INSIGHTS_ARTICLES.map(
    (article) => ({
      url: `${siteUrl}/insights/${article.slug}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.55,
    }),
  );

  return [...staticRoutes, ...projectRoutes, ...insightRoutes];
}
