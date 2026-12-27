"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { DEFAULT_SHOP_SLUG } from "@/lib/shop";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export type SignupState = { error?: string; shopName?: string; email?: string };

function slugify(name: string) {
  const base = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);
  return base || "shop";
}

async function uniqueSlug(name: string) {
  const base = slugify(name);
  for (let i = 0; i < 5; i++) {
    const slug = `${base}-${Math.random().toString(36).slice(2, 6)}`;
    const taken = await prisma.vendor.findUnique({
      where: { slug },
      select: { id: true },
    });
    if (!taken) return slug;
  }
  return `${base}-${Date.now().toString(36)}`;
}

export async function signup(
  _prev: SignupState,
  formData: FormData,
): Promise<SignupState> {
  const shopName = String(formData.get("shopName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const keep = { shopName, email };

  if (shopName.length < 2 || shopName.length > 40) {
    return { error: "Shop name must be 2 to 40 characters.", ...keep };
  }
  if (!email.includes("@")) {
    return { error: "Enter a valid email address.", ...keep };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters.", ...keep };
  }
  if (email.length > 254 || password.length > 72) {
    return { error: "Email or password is too long.", ...keep };
  }

  const ip = await getClientIp();
  if (!(await rateLimit(`signup:${ip}`, 3, 60 * 60))) {
    return {
      error:
        "Too many new shops from this network. Please try again in an hour.",
      ...keep,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) {
    const taken = /already|registered/i.test(error.message);
    return {
      error: taken
        ? "That email already has an account. Sign in instead."
        : "Could not create your account. Check your email and password.",
      ...keep,
    };
  }
  if (!data.user || !data.session) {
    return {
      error:
        "Account created, but email confirmation is still on in Supabase. Turn it off, then sign in.",
      ...keep,
    };
  }
  const userId = data.user.id;

  try {
    // Akin Kitchen is the template for every demo shop
    const template = await prisma.vendor.findUnique({
      where: { slug: DEFAULT_SHOP_SLUG },
      include: {
        categories: { orderBy: { sortOrder: "asc" } },
        menuItems: { orderBy: { sortOrder: "asc" } },
      },
    });
    if (!template) {
      return { error: "The template shop is missing.", ...keep };
    }
    const slug = await uniqueSlug(shopName);

    await prisma.$transaction(async (tx) => {
      const vendor = await tx.vendor.create({
        data: {
          slug,
          name: shopName,
          headline: template.headline,
          subheadline: template.subheadline,
          heroImage: template.heroImage,
          // Placeholder contact details, never your real number
          phone: "08000000000",
          whatsapp: "2348000000000",
          address: "Your address, Lagos",
          hours: "9:00 am to 9:00 pm, daily",
          isOpen: true,
          deliveryFeeKobo: 100000,
          serviceFeeKobo: template.serviceFeeKobo,
          payOnDeliveryEnabled: true,
          authUserId: userId,
        },
      });

      // Ids are unique across all shops, so every copy gets a new id
      const categoryIds = new Map(
        template.categories.map((c) => [c.id, crypto.randomUUID()]),
      );
      await tx.category.createMany({
        data: template.categories.map((c) => ({
          id: categoryIds.get(c.id)!,
          vendorId: vendor.id,
          name: c.name,
          sortOrder: c.sortOrder,
        })),
      });

      await tx.menuItem.createMany({
        data: template.menuItems.map((i) => ({
          vendorId: vendor.id,
          categoryId: categoryIds.get(i.categoryId)!,
          name: i.name,
          description: i.description,
          prepInfo: i.prepInfo,
          priceKobo: i.priceKobo,
          image: i.image,
          isPopular: i.isPopular,
          isAvailable: true,
          sortOrder: i.sortOrder,
        })),
      });
    });
  } catch (e) {
    console.error("signup: could not create the demo shop", e);
    return {
      error:
        "Your account was created, but we could not set up the shop. Please tell the developer.",
      ...keep,
    };
  }

  redirect("/dashboard");
}
