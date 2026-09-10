import { getSeoDeployment } from "./seo-config";

const deployment = getSeoDeployment(process.env);
const city = process.env.BUSINESS_CITY || "Koduvayur";
const district = process.env.BUSINESS_DISTRICT || "Palakkad";
const region = process.env.BUSINESS_REGION || "Kerala";

function httpsLink(value?: string) {
  try {
    const url = new URL(value || "");
    return url.protocol === "https:" && !url.username && !url.password
      ? url.toString()
      : "";
  } catch {
    return "";
  }
}

export const site = {
  name: "Smart Care",
  url: deployment.url,
  description: `Home appliance repair in ${city}, ${district}. Request washing machine, refrigerator, AC, TV, microwave and water purifier service from Smart Care.`,
  phone: process.env.BUSINESS_PHONE || "",
  whatsapp: (process.env.BUSINESS_WHATSAPP || "").replace(/\D/g, ""),
  email: process.env.BUSINESS_EMAIL || "",
  city,
  district,
  region,
  country: process.env.BUSINESS_COUNTRY || "IN",
  street: process.env.BUSINESS_STREET || "",
  postalCode: process.env.BUSINESS_POSTAL_CODE || "",
  areas: [
    ...new Set(
      (process.env.BUSINESS_SERVICE_AREAS || city)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ],
  hours: process.env.BUSINESS_HOURS || "",
  mapUrl: httpsLink(process.env.BUSINESS_MAP_URL),
  googleProfile: httpsLink(process.env.BUSINESS_GOOGLE_PROFILE_URL),
  instagram: (process.env.INSTAGRAM_USERNAME || "")
    .replace(/^@/, "")
    .replace(/[^a-zA-Z0-9_.]/g, ""),
  bookingEnabled: Boolean(
    process.env.BOOKING_WEBHOOK_URL && process.env.BOOKING_WEBHOOK_SECRET,
  ),
  indexable: deployment.indexable,
};

export const locationLabel = [site.city, site.district]
  .filter(Boolean)
  .join(", ");
export const fullLocationLabel = [site.city, site.district, site.region]
  .filter(Boolean)
  .join(", ");

export const contactDetails = {
  phone: site.phone,
  whatsapp: site.whatsapp,
  email: site.email,
  bookingEnabled: site.bookingEnabled,
};
export type ContactDetails = typeof contactDetails;
export const instagramUrl = site.instagram
  ? `https://www.instagram.com/${site.instagram}/`
  : null;
