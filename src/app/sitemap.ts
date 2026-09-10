import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services, guides } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];
  return [
    "",
    "/services",
    "/about",
    "/our-work",
    "/contact",
    "/guides",
    ...services.map((s) => `/services/${s.slug}`),
    ...guides.map((g) => `/guides/${g.slug}`),
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "/our-work" ? "daily" : "monthly",
    priority: !path ? 1 : path.startsWith("/services") ? 0.9 : 0.7,
  }));
}
