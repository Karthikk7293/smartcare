import test from "node:test";
import assert from "node:assert/strict";
import {
  bookingSchema,
  isValidBookingDate,
} from "../src/lib/booking-validation";
import { normalizeInstagramMedia } from "../src/lib/instagram-media";
const valid = {
  requestId: "269e59b4-5f2d-4c0a-83df-ce5c5557358f",
  name: "Test Customer",
  phone: "+91 98765 43210",
  service: "washing-machine-repair",
  area: "Test Area",
  issue: "Machine does not spin",
  consent: true,
  website: "",
};
test("booking accepts a valid request and trims customer input", () => {
  const result = bookingSchema.parse({ ...valid, name: " Test Customer " });
  assert.equal(result.name, "Test Customer");
  assert.equal(result.date, "");
});
test("booking rejects forged service, absent consent, spam, invalid phones and missing request IDs", () => {
  for (const bad of [
    { service: "invented" },
    { consent: false },
    { website: "spam.example" },
    { phone: "-------" },
    { phone: "1234567890123456" },
    { requestId: "" },
    { issue: "x" },
    { name: " " },
    { area: " " },
  ])
    assert.equal(
      bookingSchema.safeParse({ ...valid, ...bad }).success,
      false,
      JSON.stringify(bad),
    );
});
test("preferred date rejects rollover dates, old dates and dates beyond next year", () => {
  assert.equal(isValidBookingDate(""), true);
  assert.equal(isValidBookingDate("2026-02-30"), false);
  assert.equal(isValidBookingDate("2020-01-01"), false);
  assert.equal(isValidBookingDate("2099-01-01"), false);
  assert.equal(
    isValidBookingDate(
      new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    ),
    true,
  );
});
test("Instagram normalizer includes videos inside carousels and excludes images", () => {
  const result = normalizeInstagramMedia([
    {
      id: "1",
      media_type: "VIDEO",
      media_url: "https://cdn.example/reel.mp4",
      permalink: "https://www.instagram.com/reel/one/",
      caption: "Repair in progress",
    },
    {
      id: "2",
      media_type: "IMAGE",
      media_url: "https://cdn.example/photo.jpg",
      permalink: "https://www.instagram.com/p/two/",
    },
    {
      id: "3",
      media_type: "CAROUSEL_ALBUM",
      permalink: "https://www.instagram.com/p/three/",
      caption: "Three",
      children: {
        data: [
          {
            id: "3a",
            media_type: "IMAGE",
            media_url: "https://cdn.example/a.jpg",
          },
          {
            id: "3b",
            media_type: "VIDEO",
            media_url: "https://cdn.example/b.mp4",
          },
        ],
      },
    },
  ]);
  assert.deepEqual(
    result.map((v) => v.id),
    ["1", "3b"],
  );
  assert.equal(result[1].permalink, "https://www.instagram.com/p/three/");
});
test("Instagram normalizer rejects unsafe URLs, malformed media and off-site permalinks", () => {
  for (const media of [
    {
      id: "1",
      media_type: "VIDEO",
      media_url: "javascript:alert(1)",
      permalink: "https://www.instagram.com/p/1/",
    },
    {
      id: "2",
      media_type: "VIDEO",
      media_url: "https://cdn.example/v.mp4",
      permalink: "https://instagram.com.evil.example/",
    },
    null,
    {},
  ])
    assert.deepEqual(normalizeInstagramMedia([media]), []);
  assert.deepEqual(normalizeInstagramMedia({ data: [] }), []);
});
