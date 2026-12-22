import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { getSeoDeployment } from "../src/lib/seo-config";

test("indexing requires an explicit launch flag and a public HTTPS domain", () => {
  assert.equal(getSeoDeployment({}).indexable, false);
  const valid = {
    SITE_URL: "https://smartcare-seo-check.in",
    ALLOW_INDEXING: "true",
  };
  assert.equal(getSeoDeployment(valid).indexable, true);
  assert.equal(
    getSeoDeployment({ ...valid, ALLOW_INDEXING: "false" }).indexable,
    false,
  );
  for (const SITE_URL of [
    "not a URL",
    "http://smartcare-seo-check.in",
    "https://localhost",
    "https://preview.localhost",
    "https://127.0.0.1",
    "https://192.168.1.4",
    "https://[::1]",
    "https://example.com",
    "https://www.example.org",
    "https://smartcare.test",
    "https://smartcare.invalid",
    "https://smartcare.local",
    "https://smartcare.internal",
    "https://smartcare-seo-check.in/subpath",
    "https://smartcare-seo-check.in?preview=1",
    "https://smartcare-seo-check.in#preview",
    "https://smartcare-seo-check.in:3000",
    "https://user:secret@smartcare-seo-check.in",
  ])
    assert.equal(
      getSeoDeployment({ ...valid, SITE_URL }).indexable,
      false,
      SITE_URL,
    );
});

test("hosting previews remain noindex even when production settings are inherited", () => {
  const env = {
    SITE_URL: "https://smartcare-seo-check.in",
    ALLOW_INDEXING: "true",
  };
  for (const preview of [
    { VERCEL_ENV: "preview" },
    { VERCEL_ENV: "development" },
    { CONTEXT: "deploy-preview" },
    { CONTEXT: "branch-deploy" },
  ]) {
    assert.equal(getSeoDeployment({ ...env, ...preview }).indexable, false);
  }
  assert.equal(
    getSeoDeployment({ ...env, VERCEL_ENV: "production" }).indexable,
    true,
  );
  assert.equal(
    getSeoDeployment({ ...env, CONTEXT: "production" }).indexable,
    true,
  );
});

test("launch sitemap, robots and schema agree on canonical URLs and confirmed coverage", () => {
  // A new process isolates the build-time configuration from preview tests.
  // These are fixtures only; no domain is contacted or configured for the website.
  const result = spawnSync(
    process.execPath,
    [
      "--import",
      "tsx",
      "--input-type=module",
      "-e",
      `
    import { createRequire } from 'node:module';
    const require = createRequire(import.meta.url);
    const { businessSchema, serviceSchema, websiteSchema } = require('./src/lib/seo.ts');
    const { services } = require('./src/lib/content.ts');
    const sitemap = require('./src/app/sitemap.ts').default;
    const robots = require('./src/app/robots.ts').default;
    console.log(JSON.stringify({business: businessSchema(), website: websiteSchema(), service: serviceSchema(services[0]), sitemap: sitemap(), robots: robots()}));
  `,
    ],
    {
      cwd: process.cwd(),
      encoding: "utf8",
      env: {
        ...process.env,
        SITE_URL: "https://smartcare-seo-check.in",
        ALLOW_INDEXING: "true",
        VERCEL_ENV: "production",
        CONTEXT: "production",
        BUSINESS_CITY: "Koduvayur",
        BUSINESS_DISTRICT: "Palakkad",
        BUSINESS_REGION: "Kerala",
        BUSINESS_SERVICE_AREAS: "Koduvayur",
        BUSINESS_STREET: "",
        BUSINESS_PHONE: "",
      },
    },
  );
  assert.equal(result.status, 0, result.stderr);
  const output = JSON.parse(result.stdout);
  assert.equal(output.business["@type"], "Organization");
  assert.equal(output.business.address, undefined);
  assert.equal(output.business.aggregateRating, undefined);
  assert.deepEqual(output.service.areaServed, [
    { "@type": "Place", name: "Koduvayur" },
  ]);
  assert.equal(output.service.provider["@id"], output.business["@id"]);
  assert.equal(output.website.publisher["@id"], output.business["@id"]);
  assert.equal(output.business.hasOfferCatalog.itemListElement.length, 6);
  const urls: string[] = output.sitemap.map(
    (entry: { url: string }) => entry.url,
  );
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(urls.length, 17);
  assert.ok(urls.includes("https://smartcare-seo-check.in/service-areas"));
  assert.ok(
    urls.every(
      (url) =>
        url.startsWith("https://smartcare-seo-check.in") &&
        !url.includes("/api/"),
    ),
  );
  const guideEntries = output.sitemap.filter((entry: { url: string }) =>
    entry.url.includes("/guides/"),
  );
  assert.ok(
    guideEntries.every(
      (entry: { lastModified: string }) => entry.lastModified === "2026-09-10",
    ),
  );
  assert.equal(
    output.robots.sitemap,
    "https://smartcare-seo-check.in/sitemap.xml",
  );
  assert.equal(output.robots.rules.allow, "/");
});
