import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { orderIsVisible } from "@/lib/orders";

export async function NewOrdersBadge() {
  const { vendor } = await getSession();
  if (!vendor) return null;
  const count = await prisma.order.count({
    where: { vendorId: vendor.id, ...orderIsVisible, status: "NEW" },
  });
  if (count === 0) return null;
  return (
    <span className="ml-1.5 inline-block bg-chili px-1.5 text-sm text-cream">
      {count}
    </span>
  );
}
