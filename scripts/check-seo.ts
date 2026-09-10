import { loadEnvConfig } from "@next/env";
import { getSeoDeployment } from "../src/lib/seo-config";

// Use the same production env-file precedence as `next build`.
loadEnvConfig(process.cwd(), false);

async function main() {
  const { site } = await import("../src/lib/site");
  const deployment = getSeoDeployment(process.env);
  const required: [string, boolean][] = [
    [
      "SITE_URL is a real HTTPS domain without a path, query or port",
      deployment.publicDomain,
    ],
    [
      "Public launch indexing is enabled outside a preview deployment",
      deployment.indexable,
    ],
    [
      "City, district, state, country and service coverage are configured",
      Boolean(
        site.city &&
        site.district &&
        site.region &&
        site.country &&
        site.areas.length,
      ),
    ],
    [
      "A business phone number is configured",
      /^\+?[\d\s().-]{7,25}$/.test(site.phone) &&
        site.phone.replace(/\D/g, "").length >= 7,
    ],
    [
      "Customers can submit an enquiry or contact the business",
      Boolean(site.bookingEnabled || site.whatsapp || site.phone || site.email),
    ],
  ];
  const optional: [string, boolean][] = [
    ["Google Business Profile URL is configured", Boolean(site.googleProfile)],
    [
      "Google Search Console HTML verification is configured (skip if using DNS verification)",
      Boolean(process.env.GOOGLE_SITE_VERIFICATION),
    ],
    [
      "Full business address is configured for LocalBusiness markup; use only a public business address",
      Boolean(site.street && site.postalCode),
    ],
    ["Business opening hours are configured", Boolean(site.hours)],
    [
      "Instagram account and server credentials are configured",
      Boolean(
        site.instagram &&
        process.env.INSTAGRAM_USER_ID &&
        process.env.INSTAGRAM_ACCESS_TOKEN,
      ),
    ],
  ];
  console.log("Smart Care SEO launch configuration\n");
  for (const [label, passed] of required)
    console.log(`${passed ? "PASS" : "NEEDS SETUP"}  ${label}`);
  console.log("\nAdditional setup");
  for (const [label, passed] of optional)
    console.log(`${passed ? "PASS" : "REVIEW"}  ${label}`);
  console.log(
    "\nThis checks configuration only. After deployment, verify live pages, crawlability, Search Console and the Business Profile. It does not measure rankings or validate ownership.",
  );
  if (required.some(([, passed]) => !passed)) process.exitCode = 1;
}

main().catch(() => {
  console.error(
    "Unable to check configuration. Confirm the environment files are readable.",
  );
  process.exitCode = 1;
});
