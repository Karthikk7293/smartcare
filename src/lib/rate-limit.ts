import "server-only";
import { createHash } from "node:crypto";
const memory = new Map<string, { count: number; expiry: number }>();
const WINDOW = 15 * 60 * 1000;
export async function allowBookingRequest(address: string): Promise<boolean> {
  const key = `smartcare:booking:${createHash("sha256").update(address).digest("hex").slice(0, 32)}`;
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (redisUrl && redisToken) {
    const response = await fetch(`${redisUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, "900", "NX"],
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return false;
    const result = await response.json();
    return typeof result[0]?.result === "number" && result[0].result <= 5;
  }
  const now = Date.now();
  for (const [k, value] of memory) if (value.expiry <= now) memory.delete(k);
  const entry = memory.get(key);
  if (entry) {
    entry.count++;
    return entry.count <= 5;
  }
  if (memory.size >= 10_000) return false;
  memory.set(key, { count: 1, expiry: now + WINDOW });
  return true;
}
