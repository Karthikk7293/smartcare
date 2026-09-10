import type { Metadata } from "next";
import { site, instagramUrl } from "./site";
import { services, type Guide, type Service } from "./content";
import { serviceContent } from "./service-content";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title: { absolute: `${title} | Smart Care` },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Smart Care`,
      description,
      url: path,
      type: "website",
      siteName: site.name,
      locale: "en_IN",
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
      title: `${title} | Smart Care`,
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
    ...(site.mapUrl && site.street ? { hasMap: site.mapUrl } : {}),
    sameAs: [instagramUrl, site.googleProfile].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Home appliance services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${site.url}/services/${service.slug}#service`,
          name: serviceContent[service.slug].linkLabel,
          url: `${site.url}/services/${service.slug}`,
        },
      })),
    },
  };
}
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: `${site.url}/`,
    inLanguage: "en-IN",
    publisher: { "@id": `${site.url}/#business` },
  };
}
export function serviceSchema(service: Service) {
  const content = serviceContent[service.slug];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/services/${service.slug}#service`,
    name: `${content.linkLabel} in ${site.city}`,
    serviceType: content.linkLabel,
    description: content.description,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: site.areas.map((name) => ({ "@type": "Place", name })),
  };
}
export function articleSchema(guide: Guide) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${site.url}/guides/${guide.slug}#article`,
    headline: guide.title,
    description: guide.description,
    dateModified: guide.updatedAt,
    inLanguage: "en-IN",
    mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
    author: {
      "@type": "Organization",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: `${site.url}/about`,
    },
    publisher: { "@id": `${site.url}/#business` },
    about: { "@id": `${site.url}/services/${guide.service}#service` },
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
