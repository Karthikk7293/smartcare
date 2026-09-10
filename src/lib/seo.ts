import type { Metadata } from "next";
import { site, instagramUrl } from "./site";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Smart Care`,
      description,
      url: path,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Smart Care — Smart service. Better care.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type":
      site.street && site.city ? "HomeAndConstructionBusiness" : "Organization",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    description: site.description,
    image: `${site.url}/images/home-appliances.webp`,
    logo: `${site.url}/brand/smart-care-logo.png`,
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.street && site.city
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.street,
            addressLocality: site.city,
            addressRegion: site.region,
            postalCode: site.postalCode,
            addressCountry: site.country,
          },
        }
      : {}),
    ...(site.areas.length
      ? { areaServed: site.areas.map((name) => ({ "@type": "Place", name })) }
      : {}),
    ...(instagramUrl ? { sameAs: [instagramUrl] } : {}),
  };
}
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: i.name,
      item: `${site.url}${i.path}`,
    })),
  };
}
