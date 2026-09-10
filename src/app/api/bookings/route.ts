import { NextRequest, NextResponse } from "next/server";
import { bookingSchema } from "@/lib/booking-validation";
import { allowBookingRequest } from "@/lib/rate-limit";
import { site } from "@/lib/site";
export const runtime = "nodejs";
function fail(
  error: string,
  status: number,
  headers: Record<string, string> = {},
) {
  return NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store", ...headers } },
  );
}
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("host");
  const expectedOrigin = process.env.SITE_URL
    ? site.url
    : requestHost
      ? `${request.nextUrl.protocol}//${requestHost}`
      : site.url;
  if (!origin || origin !== expectedOrigin)
    return fail("Please submit your request from the Smart Care website.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return fail("Please send a valid service request.", 415);
  if (Number(request.headers.get("content-length") || "0") > 12_000)
    return fail("Your request is too large. Please shorten the details.", 413);
  let raw: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return fail("Please complete the service request form.", 400);
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 12_000) {
        await reader.cancel();
        return fail("Your request is too large.", 413);
      }
      chunks.push(value);
    }
    raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return fail("Please complete the service request form.", 400);
  }
  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success)
    return fail(
      "Please check your name, phone number, appliance, area, issue and consent. Preferred dates must be within the next year.",
      400,
    );
  const webhook = process.env.BOOKING_WEBHOOK_URL;
  const secret = process.env.BOOKING_WEBHOOK_SECRET;
  if (!webhook || !secret)
    return fail(
      "Online booking is opening soon. Please use an available contact option on our contact page.",
      503,
    );
  try {
    if (new URL(webhook).protocol !== "https:")
      return fail(
        "Online booking is temporarily unavailable. Please contact the team directly.",
        503,
      );
    // Configure your hosting proxy to overwrite x-forwarded-for, rather than trusting client values.
    const address =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (!(await allowBookingRequest(address)))
      return fail(
        "You’ve sent several requests. Please wait 15 minutes before trying again.",
        429,
        { "Retry-After": "900" },
      );
    const booking = { ...parsed.data, website: undefined };
    const reference = `SC-${booking.requestId}`;
    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secret}`,
        "Idempotency-Key": booking.requestId,
      },
      body: JSON.stringify({
        ...booking,
        reference,
        receivedAt: new Date().toISOString(),
        source: "smart-care-website",
        status: "requested",
      }),
      signal: AbortSignal.timeout(12_000),
      redirect: "error",
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Delivery not acknowledged");
    return NextResponse.json(
      {
        reference,
        message:
          "Request received. The team will contact you to confirm availability.",
      },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return fail(
      "We couldn’t confirm delivery. Please retry this request or contact the team directly; your visit is not yet confirmed.",
      502,
    );
  }
}
