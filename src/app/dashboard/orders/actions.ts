"use server";

import { revalidatePath } from "next/cache";
import { requireVendor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Status =
  | "NEW"
  | "CONFIRMED"
  | "PREPARING"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

const ALLOWED: Record<Status, Status[]> = {
  NEW: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PREPARING", "CANCELLED"],
  PREPARING: ["OUT_FOR_DELIVERY", "CANCELLED"],
  OUT_FOR_DELIVERY: ["DELIVERED", "CANCELLED"],
  DELIVERED: [],
  CANCELLED: [],
};

export async function updateOrderStatus(orderId: string, nextStatus: string) {
  // Always check who is asking, even though the page is already protected.
  const { vendor } = await requireVendor();

  const order = await prisma.order.findFirst({
    where: { id: orderId, vendorId: vendor.id },
    select: { id: true, status: true },
  });
  if (!order) return { ok: false, message: "Order not found." };

  const allowed = ALLOWED[order.status as Status] ?? [];
  if (!allowed.includes(nextStatus as Status)) {
    return { ok: false, message: "That change is not allowed." };
  }

  const result = await prisma.order.updateMany({
    where: { id: order.id, vendorId: vendor.id, status: order.status },
    data: { status: nextStatus as Status },
  });
  if (result.count === 0) {
    return { ok: false, message: "This order just changed. Please refresh." };
  }

  revalidatePath("/dashboard/orders");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function deleteOrder(orderId: string) {
  const { vendor } = await requireVendor();
  const result = await prisma.order.deleteMany({
    where: {
      id: orderId,
      vendorId: vendor.id,
      status: { in: ["DELIVERED", "CANCELLED"] },
    },
  });
  if (result.count === 0) {
    return { ok: false, message: "Only finished orders can be deleted." };
  }
  revalidatePath("/dashboard/orders");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function clearFinishedOrders() {
  const { vendor } = await requireVendor();
  await prisma.order.deleteMany({
    where: {
      vendorId: vendor.id,
      status: { in: ["DELIVERED", "CANCELLED"] },
    },
  });
  revalidatePath("/dashboard/orders");
  revalidatePath("/dashboard");
  return { ok: true };
}
