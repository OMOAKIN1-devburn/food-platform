import { Suspense } from "react";
import Link from "next/link";
import { requireVendor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/format";
import { LinkButton } from "@/components/ui/LinkButton";
import { MenuRowActions } from "./MenuRowActions";

async function MenuList() {
  const { vendor } = await requireVendor();
  const categories = await prisma.category.findMany({
    where: { vendorId: vendor.id },
    orderBy: { sortOrder: "asc" },
    include: { items: { orderBy: { sortOrder: "asc" } } },
  });

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl">Your menu</h2>
        <LinkButton href="/dashboard/menu/new">Add item</LinkButton>
      </div>

      {categories.map((c) => (
        <section key={c.id} className="mt-8">
          <h3 className="text-xl">{c.name}</h3>
          {c.items.length === 0 ? (
            <p className="mt-2 text-base text-muted">No items in this category.</p>
          ) : (
            <ul className="mt-3 divide-y divide-line border border-line bg-white">
              {c.items.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-base font-medium">
                      {item.name}
                      {!item.isAvailable && (
                        <span className="ml-2 bg-sand px-2 py-0.5 text-sm font-normal">Hidden</span>
                      )}
                      {item.isPopular && (
                        <span className="ml-2 bg-sand px-2 py-0.5 text-sm font-normal">Popular</span>
                      )}
                    </p>
                    <p className="text-sm text-muted tabular-nums">{formatNaira(item.priceKobo)}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-5">
                    <Link href={`/dashboard/menu/${item.id}`} className="py-2 text-base text-chili underline">
                      Edit
                    </Link>
                    <MenuRowActions id={item.id} name={item.name} available={item.isAvailable} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}

export default function DashboardMenuPage() {
  return (
    <Suspense fallback={<p className="text-base text-muted">Loading menu...</p>}>
      <MenuList />
    </Suspense>
  );
}
