import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = "https://www.elphinstone.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/about", "/contact"];
  return routes.map((route) => ({
    url: `${base}${route}/`,
    lastModified: new Date("2026-07-23"),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
