import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services, guides } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];
  return [
    "",
    "/services",
    "/service-areas",
    "/how-we-work",
    "/about",
    "/our-work",
    "/contact",
    "/guides",
    ...services.map((s) => `/services/${s.slug}`),
  ]
    .map((path) => ({
      url: `${site.url}${path}`,
    }))
    .concat(
      guides.map((g) => ({
        url: `${site.url}/guides/${g.slug}`,
        lastModified: g.updatedAt,
      })),
    );
}
