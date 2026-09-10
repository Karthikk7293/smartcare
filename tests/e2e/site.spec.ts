import { test, expect } from "@playwright/test";
test("home has real navigation, loaded artwork and no horizontal overflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Smart service.",
  );
  await expect(page.locator(".hero-image img")).toBeVisible();
  expect(
    await page
      .locator(".hero-image img")
      .evaluate(
        (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
      ),
  ).toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.locator(".service-card").first().click();
  await expect(page).toHaveURL(/washing-machine-repair/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Washing machine care",
  );
  expect(errors).toEqual([]);
});
test("booking chooses the service, handles keyboard close and reports preview availability honestly", async ({
  page,
}) => {
  await page.goto("/services/ac-repair");
  await page
    .getByRole("button", { name: "Book air conditioner service" })
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel("Which appliance?")).toHaveValue("ac-repair");
  await expect(
    dialog.getByText("Online service requests are opening soon", {
      exact: false,
    }),
  ).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: "Request a service" }),
  ).toBeDisabled();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: "Book air conditioner service" }),
  ).toBeFocused();
});
test("FAQ expands and guides navigate", async ({ page }) => {
  await page.goto("/");
  const question = page
    .locator("summary")
    .filter({ hasText: "Will I know the cost" });
  await question.click();
  await expect(
    page.getByText("The technician first checks the appliance", {
      exact: false,
    }),
  ).toBeVisible();
  await page.locator(".guide-card").first().click();
  await expect(page).toHaveURL(/guides\/washing-machine-care/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Small habits",
  );
});
test("Instagram missing connection has a useful honest fallback", async ({
  page,
  request,
}) => {
  await page.goto("/our-work");
  await expect(
    page.getByRole("heading", { name: "Good work deserves a closer look." }),
  ).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
  const response = await request.get("/api/instagram");
  expect(response.status()).toBe(200);
  expect((await response.json()).status).toBe("unconfigured");
  expect(
    (await request.get("/api/instagram?after=https://evil.example")).status(),
  ).toBe(400);
});
test("booking API rejects cross-origin, invalid, oversized and unconfigured requests", async ({
  request,
}) => {
  const data = {
    requestId: "269e59b4-5f2d-4c0a-83df-ce5c5557358f",
    name: "Test Customer",
    phone: "+919876543210",
    service: "ac-repair",
    area: "Test Area",
    issue: "Not cooling",
    consent: true,
    website: "",
  };
  expect(
    (
      await request.post("/api/bookings", {
        data,
        headers: { Origin: "https://untrusted.example" },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post("/api/bookings", {
        data: { ...data, consent: false },
        headers: { Origin: "http://localhost:3000" },
      })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.post("/api/bookings", {
        data: { ...data, issue: "a".repeat(13000) },
        headers: { Origin: "http://localhost:3000" },
      })
    ).status(),
  ).toBe(413);
  const response = await request.post("/api/bookings", {
    data,
    headers: { Origin: "http://localhost:3000" },
  });
  expect(response.status()).toBe(503);
  expect((await response.json()).error).toContain("opening soon");
});
test("preview SEO prevents indexing and unknown routes return 404", async ({
  page,
  request,
}) => {
  await page.goto("/services/refrigerator-repair");
  await expect(page).toHaveTitle(/Refrigerator Repair & Service/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  const schemas = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  expect(schemas.some((s) => JSON.parse(s)["@type"] === "Service")).toBe(true);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
  expect((await request.get("/services/not-a-service")).status()).toBe(404);
});
test("all content routes load and mobile menu works", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Contact" })
      .click();
    await expect(page).toHaveURL(/contact/);
  }
  for (const path of [
    "/services",
    "/about",
    "/contact",
    "/guides",
    "/privacy",
    "/terms",
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
});
