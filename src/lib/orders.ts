import type { Prisma } from "@/generated/prisma/client";

// Online orders only reach the vendor once they are paid.
// Pay-on-delivery orders always show.
export const orderIsVisible = {
  OR: [{ paymentMethod: "ON_DELIVERY" }, { paymentStatus: "PAID" }],
} satisfies Prisma.OrderWhereInput;
