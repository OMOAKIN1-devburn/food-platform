import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";

// The visitor's IP. Netlify sets x-nf-client-connection-ip, which visitors
// cannot fake. x-forwarded-for is the fallback (localhost).
export async function getClientIp() {
  const h = await headers();
  return (
    h.get("x-nf-client-connection-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

// true = allowed, false = limit reached.
// Kept in the database so it works across Netlify's servers.
export async function rateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
) {
  const now = new Date();
  const resetAt = new Date(now.getTime() + windowSeconds * 1000);
  try {
    const row = await prisma.rateLimit.upsert({
      where: { key },
      create: { key, count: 1, resetAt },
      update: { count: { increment: 1 } },
    });
    if (row.resetAt <= now) {
      // Old window ended: start fresh, this request is number 1
      await prisma.rateLimit.update({
        where: { key },
        data: { count: 1, resetAt },
      });
      return true;
    }
    return row.count <= limit;
  } catch (e) {
    console.error("rateLimit failed", e);
    return true; // never block real users because the counter broke
  }
}
