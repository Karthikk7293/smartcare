import { z } from "zod";

const mediaSchema = z.object({
  id: z.string(),
  caption: z.string().optional(),
  media_type: z.string(),
  media_url: z.string().optional(),
  thumbnail_url: z.string().optional(),
  permalink: z.string(),
  timestamp: z.string().optional(),
  children: z
    .object({
      data: z.array(
        z.object({
          id: z.string(),
          media_type: z.string(),
          media_url: z.string().optional(),
          thumbnail_url: z.string().optional(),
        }),
      ),
    })
    .optional(),
});
export type InstagramVideo = {
  id: string;
  caption: string;
  url: string;
  thumbnail: string | null;
  permalink: string;
  timestamp: string | null;
};
function httpsUrl(input?: string) {
  if (!input) return null;
  try {
    const url = new URL(input);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}
export function normalizeInstagramMedia(raw: unknown): InstagramVideo[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item) => {
    const parsed = mediaSchema.safeParse(item);
    if (!parsed.success) return [];
    const media = parsed.data;
    const permalink = httpsUrl(media.permalink);
    if (
      !permalink ||
      !/(^|\.)instagram\.com$/.test(new URL(permalink).hostname)
    )
      return [];
    const videos =
      media.media_type === "CAROUSEL_ALBUM"
        ? media.children?.data || []
        : [media];
    return videos
      .filter((v) => v.media_type === "VIDEO")
      .flatMap((v) => {
        const url = httpsUrl(v.media_url);
        return url
          ? [
              {
                id: v.id,
                caption: media.caption || "A little care from Smart Care",
                url,
                thumbnail: httpsUrl(v.thumbnail_url),
                permalink,
                timestamp:
                  media.timestamp && !Number.isNaN(Date.parse(media.timestamp))
                    ? media.timestamp
                    : null,
              },
            ]
          : [];
      });
  });
}
export type InstagramFeed = {
  videos: InstagramVideo[];
  nextCursor: string | null;
  status: "connected" | "unconfigured" | "unavailable";
};
