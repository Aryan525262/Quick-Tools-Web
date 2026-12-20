import type { MetadataRoute } from "next";

const siteUrl = "https://quicktools.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/tools/json-formatter",
    "/tools/jwt-decoder",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith("/tools/") ? "monthly" : "yearly",
    priority: route === "" ? 1 : route.startsWith("/tools/") ? 0.8 : 0.4,
  }));
}
