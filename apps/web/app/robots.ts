import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/chat",
          "/journal",
          "/memory",
          "/analytics",
        ],
      },
    ],
    sitemap: "https://herbecoming.app/sitemap.xml",
    host: "https://herbecoming.app",
  };
}
