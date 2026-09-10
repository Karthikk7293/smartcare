function getSiteUrl() {
  try {
    const url = new URL(process.env.SITE_URL || "http://localhost:3000");
    if (!["https:", "http:"].includes(url.protocol))
      throw new Error("Invalid site protocol");
    return url.origin;
  } catch {
    return "http://localhost:3000";
  }
}

export const site = {
  name: "Smart Care",
  url: getSiteUrl(),
  description:
    "Thoughtful repair, servicing and installation for your home appliances. Book washing machine, refrigerator, AC, television and kitchen appliance care with Smart Care.",
  phone: process.env.BUSINESS_PHONE || "",
  whatsapp: (process.env.BUSINESS_WHATSAPP || "").replace(/\D/g, ""),
  email: process.env.BUSINESS_EMAIL || "",
  city: process.env.BUSINESS_CITY || "",
  region: process.env.BUSINESS_REGION || "",
  country: process.env.BUSINESS_COUNTRY || "IN",
  street: process.env.BUSINESS_STREET || "",
  postalCode: process.env.BUSINESS_POSTAL_CODE || "",
  areas: (process.env.BUSINESS_SERVICE_AREAS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  hours: process.env.BUSINESS_HOURS || "",
  mapUrl: process.env.BUSINESS_MAP_URL?.startsWith("https://")
    ? process.env.BUSINESS_MAP_URL
    : "",
  instagram: (process.env.INSTAGRAM_USERNAME || "")
    .replace(/^@/, "")
    .replace(/[^a-zA-Z0-9_.]/g, ""),
  bookingEnabled: Boolean(
    process.env.BOOKING_WEBHOOK_URL && process.env.BOOKING_WEBHOOK_SECRET,
  ),
  indexable: Boolean(
    process.env.SITE_URL?.startsWith("https://") &&
    process.env.ALLOW_INDEXING === "true",
  ),
};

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
