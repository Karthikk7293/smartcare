import { NextRequest, NextResponse } from "next/server";
import { getInstagramFeed } from "@/lib/instagram";
export async function GET(request: NextRequest) {
  const cursor = request.nextUrl.searchParams.get("after") || undefined;
  if (cursor && (!/^[a-zA-Z0-9_\-=+/]+$/.test(cursor) || cursor.length > 2048))
    return NextResponse.json(
      { error: "Invalid page cursor." },
      { status: 400 },
    );
  const feed = await getInstagramFeed(cursor);
  return NextResponse.json(feed, {
    status: feed.status === "unavailable" ? 503 : 200,
    headers: {
      "Cache-Control":
        feed.status === "connected"
          ? "public, s-maxage=900, stale-while-revalidate=60"
          : "no-store",
    },
  });
}
