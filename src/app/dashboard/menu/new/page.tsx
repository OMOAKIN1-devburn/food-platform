import { Suspense } from "react";
import { requireVendor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MenuItemForm } from "../MenuItemForm";

async function NewItem() {
  const { vendor } = await requireVendor();
  const categories = await prisma.category.findMany({
    where: { vendorId: vendor.id },
    orderBy: { sortOrder: "asc" },
    select: { id: true, name: true },
  });
  return (
    <>
      <h2 className="mb-6 text-2xl">Add a menu item</h2>
      <MenuItemForm categories={categories} />
    </>
  );
}

export default function NewItemPage() {
  return (
    <Suspense fallback={<p className="text-base text-muted">Loading...</p>}>
      <NewItem />
    </Suspense>
  );
}