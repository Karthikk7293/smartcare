import "server-only";
import { normalizeInstagramMedia, type InstagramFeed } from "./instagram-media";

export async function getInstagramFeed(after?: string): Promise<InstagramFeed> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;
  if (!token || !userId)
    return { videos: [], nextCursor: null, status: "unconfigured" };
  const version = process.env.INSTAGRAM_API_VERSION || "v25.0";
  if (!/^v\d+\.\d+$/.test(version) || !/^\d+$/.test(userId))
    return { videos: [], nextCursor: null, status: "unavailable" };
  try {
    const videos: InstagramFeed["videos"] = [];
    let cursor = after;
    let nextCursor: string | null = null;
    for (let page = 0; page < 5; page++) {
      const url = new URL(
        `https://graph.instagram.com/${version}/${userId}/media`,
      );
      url.searchParams.set(
        "fields",
        "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}",
      );
      url.searchParams.set("limit", "25");
      if (cursor) url.searchParams.set("after", cursor);
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
        next: { revalidate: 900, tags: ["instagram"] },
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error("Instagram request failed");
      const body = await response.json();
      if (!Array.isArray(body.data))
        throw new Error("Invalid Instagram response");
      videos.push(...normalizeInstagramMedia(body.data));
      nextCursor =
        body.paging?.next && typeof body.paging?.cursors?.after === "string"
          ? body.paging.cursors.after
          : null;
      if (videos.length >= 12 || !nextCursor || cursor === nextCursor) break;
      cursor = nextCursor;
    }
    return { videos, nextCursor, status: "connected" };
  } catch {
    // Never log access tokens, signed media URLs or upstream response bodies.
    console.warn(
      "Instagram feed unavailable. Check the account connection and token expiry.",
    );
    return { videos: [], nextCursor: null, status: "unavailable" };
  }
}
