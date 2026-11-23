import type { MetadataRoute } from "next";

const SITE = "https://herbecoming.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/topics",
    "/topics/career",
    "/topics/relationships",
    "/topics/self",
    "/topics/life-decisions",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${SITE}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "/" ? 1.0 : 0.7,
  }));
}
