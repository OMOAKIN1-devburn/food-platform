import { cache } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export const getSession = cache(async () => {
  await connection(); // build this only when someone visits, never ahead of time

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) redirect("/login");

  const vendor = await prisma.vendor.findUnique({
    where: { authUserId: claims.sub },
  });
  return { vendor, email: (claims.email as string | undefined) ?? "" };
});

// Every dashboard page and every future server action must call this.
export async function requireVendor() {
  const { vendor, email } = await getSession();
  if (!vendor) redirect("/dashboard/no-access");
  return { vendor, email };
}

// For public pages: the slug of the shop owned by whoever is logged in, or null.
// Never redirects, so customers are not affected.
export const getOwnShopSlug = cache(async () => {
  await connection();
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    const sub = data?.claims?.sub;
    if (!sub) return null;
    const vendor = await prisma.vendor.findUnique({
      where: { authUserId: sub },
      select: { slug: true },
    });
    return vendor?.slug ?? null;
  } catch {
    return null;
  }
});
