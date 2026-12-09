import {
  vendor as sampleVendor,
  categories as sampleCategories,
  menuItems as sampleItems,
} from "@/data/sample-menu";
import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { Category, MenuItem, Vendor } from "@/lib/types";

export const DEFAULT_SHOP_SLUG = "akin-kitchen";

export type Shop = {
  vendor: Vendor;
  categories: Category[];
  menuItems: MenuItem[];
};

// Cached for a few minutes. Dashboard edits clear it straight away (Step 6C).
export async function getShop(
  slug: string = DEFAULT_SHOP_SLUG,
): Promise<Shop | null> {
  "use cache";
  cacheTag(`shop:${slug}`);
  cacheLife("minutes");

  let v;
  try {
    v = await prisma.vendor.findUnique({
      where: { slug },
      include: {
        categories: { orderBy: { sortOrder: "asc" } },
        menuItems: { orderBy: { sortOrder: "asc" } },
      },
    });
  } catch (error) {
    console.error("getShop could not reach the database", error);
    return slug === DEFAULT_SHOP_SLUG
      ? {
          vendor: sampleVendor,
          categories: sampleCategories,
          menuItems: sampleItems,
        }
      : null;
  }
  if (!v) return null;

  return {
    vendor: {
      name: v.name,
      slug: v.slug,
      headline: v.headline,
      subheadline: v.subheadline,
      phone: v.phone,
      whatsapp: v.whatsapp,
      address: v.address,
      hours: v.hours,
      isOpen: v.isOpen,
      deliveryFeeKobo: v.deliveryFeeKobo,
      serviceFeeKobo: v.serviceFeeKobo,
      payOnDeliveryEnabled: v.payOnDeliveryEnabled,
      heroImage: v.heroImage,
    },
    categories: v.categories.map((c) => ({
      id: c.id,
      name: c.name,
      sortOrder: c.sortOrder,
    })),
    menuItems: v.menuItems.map((i) => ({
      id: i.id,
      categoryId: i.categoryId,
      name: i.name,
      description: i.description,
      priceKobo: i.priceKobo,
      image: i.image,
      isAvailable: i.isAvailable,
      isPopular: i.isPopular,
      prepInfo: i.prepInfo ?? undefined,
    })),
  };
}

export async function requireShop(slug: string = DEFAULT_SHOP_SLUG) {
  const shop = await getShop(slug);
  if (!shop) notFound();
  return shop;
}
