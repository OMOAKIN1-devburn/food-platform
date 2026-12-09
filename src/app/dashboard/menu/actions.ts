"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { requireVendor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type SaveResult = { error: string };
type Done = { ok: boolean; message?: string };

const STORAGE_PREFIX = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/menu-images/`;

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function saveMenuItem(formData: FormData): Promise<SaveResult> {
  const { vendor } = await requireVendor();

  const id = text(formData, "id");
  const name = text(formData, "name");
  const description = text(formData, "description");
  const prepInfo = text(formData, "prepInfo");
  const categoryId = text(formData, "categoryId");
  const image = text(formData, "image");
  const price = Number(text(formData, "price").replace(/,/g, ""));
  const isPopular = formData.get("isPopular") === "on";
  const isAvailable = formData.get("isAvailable") === "on";

  if (name.length < 2 || name.length > 80) {
    return { error: "Name must be 2 to 80 characters." };
  }
  if (description.length > 300) {
    return { error: "Keep the description under 300 characters." };
  }
  if (prepInfo.length > 80) {
    return { error: "Keep the preparation time under 80 characters." };
  }
  if (!Number.isFinite(price) || price <= 0 || price > 10_000_000) {
    return { error: "Enter a price between ₦1 and ₦10,000,000." };
  }
  if (
    image &&
    !image.startsWith(STORAGE_PREFIX) &&
    !image.startsWith("/images/")
  ) {
    return { error: "That image is not allowed. Upload it again." };
  }

  // The category must belong to this vendor
  const category = await prisma.category.findFirst({
    where: { id: categoryId, vendorId: vendor.id },
    select: { id: true },
  });
  if (!category) return { error: "Choose a category." };

  const data = {
    name,
    description,
    prepInfo: prepInfo || null,
    priceKobo: Math.round(price * 100),
    image: image || null,
    isPopular,
    isAvailable,
    categoryId: category.id,
  };

  if (id) {
    const result = await prisma.menuItem.updateMany({
      where: { id, vendorId: vendor.id },
      data,
    });
    if (result.count === 0) return { error: "Item not found." };
  } else {
    const last = await prisma.menuItem.aggregate({
      where: { vendorId: vendor.id },
      _max: { sortOrder: true },
    });
    await prisma.menuItem.create({
      data: {
        ...data,
        vendorId: vendor.id,
        sortOrder: (last._max.sortOrder ?? -1) + 1,
      },
    });
  }

  updateTag(`shop:${vendor.slug}`); // customers see the change straight away
  revalidatePath("/dashboard/menu");
  redirect("/dashboard/menu");
}

export async function setItemAvailability(
  itemId: string,
  available: boolean,
): Promise<Done> {
  const { vendor } = await requireVendor();
  const result = await prisma.menuItem.updateMany({
    where: { id: itemId, vendorId: vendor.id },
    data: { isAvailable: available },
  });
  if (result.count === 0) return { ok: false, message: "Item not found." };

  updateTag(`shop:${vendor.slug}`);
  revalidatePath("/dashboard/menu");
  return { ok: true };
}

export async function deleteMenuItem(itemId: string): Promise<Done> {
  const { vendor } = await requireVendor();
  const result = await prisma.menuItem.deleteMany({
    where: { id: itemId, vendorId: vendor.id },
  });
  if (result.count === 0) return { ok: false, message: "Item not found." };

  updateTag(`shop:${vendor.slug}`);
  revalidatePath("/dashboard/menu");
  return { ok: true };
}
