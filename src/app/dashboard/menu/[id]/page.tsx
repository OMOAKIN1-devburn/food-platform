import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireVendor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MenuItemForm } from "../MenuItemForm";

async function EditItem({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { vendor } = await requireVendor();

  const [item, categories] = await Promise.all([
    prisma.menuItem.findFirst({ where: { id, vendorId: vendor.id } }),
    prisma.category.findMany({
      where: { vendorId: vendor.id },
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true },
    }),
  ]);
  if (!item) notFound();

  return (
    <>
      <h2 className="mb-6 text-2xl">Edit {item.name}</h2>
      <MenuItemForm
        categories={categories}
        item={{
          id: item.id,
          name: item.name,
          description: item.description,
          priceNaira: item.priceKobo / 100,
          categoryId: item.categoryId,
          prepInfo: item.prepInfo ?? "",
          image: item.image ?? "",
          isPopular: item.isPopular,
          isAvailable: item.isAvailable,
        }}
      />
    </>
  );
}

export default function EditItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p className="text-base text-muted">Loading...</p>}>
      <EditItem params={params} />
    </Suspense>
  );
}