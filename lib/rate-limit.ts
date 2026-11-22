import { headers } from "next/headers";

type Entry = { count: number; resetAt: number };
const hits = new Map<string, Entry>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true as const };
  }

  entry.count += 1;
  if (entry.count > limit) {
    return {
      ok: false as const,
      retryAfter: Math.ceil((entry.resetAt - now) / 1000),
    };
  }
  return { ok: true as const };
}

// تنظيف دوري عشان الـ Map ماتكبرش
setInterval(
  () => {
    const now = Date.now();
    for (const [k, v] of hits) if (v.resetAt < now) hits.delete(k);
  },
  15 * 60 * 1000,
).unref?.();

export async function getIp() {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const firstAddress = forwardedFor?.split(",")[0]?.trim();
  return firstAddress || "unknown";
}
