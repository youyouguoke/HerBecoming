import type { MetadataRoute } from "next";
import { ARTICLES, SCRIPTS, CASES, METHODS, INSIGHTS, CATEGORY_TOPICS } from "@/lib/content";

const SITE = "https://herbecoming.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE}/growth`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/relationships`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/career`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/toolkit`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/toolkit/quotes`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/mentor`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/about`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/editorial-policy`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/contact`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const topicRoutes = (Object.keys(CATEGORY_TOPICS) as (keyof typeof CATEGORY_TOPICS)[]).flatMap(
    (category) =>
      CATEGORY_TOPICS[category].map((t) => ({
        url: `${SITE}/${category}/${t.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }))
  );

  const contentRoutes: MetadataRoute.Sitemap = [
    ...ARTICLES.map((a) => ({
      url: `${SITE}/articles/${a.slug}`,
      lastModified: new Date(a.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...SCRIPTS.map((s) => ({
      url: `${SITE}/toolkit/scripts/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...CASES.map((c) => ({
      url: `${SITE}/toolkit/cases/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...METHODS.map((m) => ({
      url: `${SITE}/toolkit/methods/${m.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...INSIGHTS.map((i) => ({
      url: `${SITE}/insights/${i.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  return [...staticRoutes, ...topicRoutes, ...contentRoutes];
}
