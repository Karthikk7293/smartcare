import test from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { POST } from "../src/app/api/bookings/route";
import { getInstagramFeed } from "../src/lib/instagram";
const requestData = {
  requestId: "abfa34d9-5c32-4592-a176-676dbe606cf5",
  name: "Test Customer",
  phone: "+919876543210",
  service: "ac-repair",
  area: "Test Area",
  issue: "Cooling is weak",
  consent: true,
  website: "",
};
function request() {
  return new NextRequest("http://localhost:3000/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "http://localhost:3000",
      "x-forwarded-for": "192.0.2.4",
    },
    body: JSON.stringify(requestData),
  });
}

test("booking delivery only acknowledges successful persistence and passes an idempotency key", async (t) => {
  const previous = {
    url: process.env.BOOKING_WEBHOOK_URL,
    secret: process.env.BOOKING_WEBHOOK_SECRET,
  };
  process.env.BOOKING_WEBHOOK_URL = "https://receiver.example/bookings";
  process.env.BOOKING_WEBHOOK_SECRET = "test-secret";
  t.after(() => {
    if (previous.url === undefined) delete process.env.BOOKING_WEBHOOK_URL;
    else process.env.BOOKING_WEBHOOK_URL = previous.url;
    if (previous.secret === undefined)
      delete process.env.BOOKING_WEBHOOK_SECRET;
    else process.env.BOOKING_WEBHOOK_SECRET = previous.secret;
  });
  const calls: { input: string; init?: RequestInit }[] = [];
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (input: string, init?: RequestInit) => {
      calls.push({ input, init });
      return new Response("{}", { status: 201 });
    },
  );
  const success = await POST(request());
  assert.equal(success.status, 201);
  assert.equal((await success.json()).reference, `SC-${requestData.requestId}`);
  assert.equal(calls[0].input, "https://receiver.example/bookings");
  assert.equal(
    new Headers(calls[0].init?.headers).get("idempotency-key"),
    requestData.requestId,
  );
  assert.equal(
    new Headers(calls[0].init?.headers).get("authorization"),
    "Bearer test-secret",
  );
  assert.equal(calls[0].init?.redirect, "error");
  const payload = JSON.parse(calls[0].init?.body as string);
  assert.equal(payload.status, "requested");
  assert.equal(payload.website, undefined);
  assert.equal(payload.consent, true);
  fetchMock.mock.mockImplementation(
    async () => new Response("{}", { status: 500 }),
  );
  assert.equal((await POST(request())).status, 502);
  fetchMock.mock.mockImplementation(async () => {
    throw new Error("timeout");
  });
  assert.equal((await POST(request())).status, 502);
  process.env.BOOKING_WEBHOOK_URL = "http://receiver.example/bookings";
  assert.equal((await POST(request())).status, 503);
});

test("Instagram follows cursors past photos and keeps credentials in server headers", async (t) => {
  const previous = {
    id: process.env.INSTAGRAM_USER_ID,
    token: process.env.INSTAGRAM_ACCESS_TOKEN,
  };
  process.env.INSTAGRAM_USER_ID = "1234";
  process.env.INSTAGRAM_ACCESS_TOKEN = "private-test-token";
  t.after(() => {
    if (previous.id === undefined) delete process.env.INSTAGRAM_USER_ID;
    else process.env.INSTAGRAM_USER_ID = previous.id;
    if (previous.token === undefined) delete process.env.INSTAGRAM_ACCESS_TOKEN;
    else process.env.INSTAGRAM_ACCESS_TOKEN = previous.token;
  });
  let count = 0;
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (input: URL, init?: RequestInit) => {
      count++;
      assert.equal(input.hostname, "graph.instagram.com");
      assert.equal(input.searchParams.has("access_token"), false);
      assert.equal(
        new Headers(init?.headers).get("Authorization"),
        "Bearer private-test-token",
      );
      if (count === 1)
        return Response.json({
          data: [
            {
              id: "p",
              media_type: "IMAGE",
              permalink: "https://www.instagram.com/p/p/",
            },
          ],
          paging: {
            next: "https://graph.instagram.com/next",
            cursors: { after: "cursor2" },
          },
        });
      assert.equal(input.searchParams.get("after"), "cursor2");
      return Response.json({
        data: [
          {
            id: "v",
            media_type: "VIDEO",
            media_url: "https://cdn.example/v.mp4",
            permalink: "https://www.instagram.com/reel/v/",
          },
        ],
      });
    },
  );
  const feed = await getInstagramFeed();
  assert.equal(count, 2);
  assert.equal(feed.status, "connected");
  assert.equal(feed.videos[0].id, "v");
  assert.equal(feed.nextCursor, null);
  t.mock.method(console, "warn", () => {});
  fetchMock.mock.mockImplementation(async () =>
    Response.json({ error: { message: "Expired token" } }, { status: 401 }),
  );
  assert.deepEqual(await getInstagramFeed(), {
    videos: [],
    status: "unavailable",
    nextCursor: null,
  });
});
