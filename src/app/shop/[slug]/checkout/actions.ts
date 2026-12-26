"use server";

import { prisma } from "@/lib/prisma";
import {
  validateCheckout,
  type CheckoutErrors,
  type CheckoutInput,
} from "@/lib/checkout";
import { calculateTotals, resolveLines } from "@/lib/pricing";
import type { CartLine, MenuItem } from "@/lib/types";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { newReference, startPayment } from "@/lib/payments";
import { shopPath } from "@/lib/shop-path";
import { sendNewOrderEmail } from "@/lib/order-email";

const MAX_QTY = 9999;

export type PlaceOrderResult =
  | { ok: true; orderNumber: number; totalKobo: number; paymentUrl?: string }
  | { ok: false; message?: string; errors?: CheckoutErrors };

export async function placeOrder(
  input: CheckoutInput,
  rawLines: CartLine[],
  slug: string,
): Promise<PlaceOrderResult> {
  try {
    const vendor = await prisma.vendor.findUnique({
      where: { slug: String(slug ?? "") },
    });
    if (!vendor) {
      return { ok: false, message: "This shop is not available right now." };
    }
    if (!vendor.isOpen) {
      return { ok: false, message: `${vendor.name} is closed right now.` };
    }

    // Never trust the browser: force every field to a string
    const clean: CheckoutInput = {
      fullName: String(input?.fullName ?? ""),
      phone: String(input?.phone ?? ""),
      email: String(input?.email ?? ""),
      address: String(input?.address ?? ""),
      note: String(input?.note ?? ""),
      paymentMethod: String(
        input?.paymentMethod,
      ) as CheckoutInput["paymentMethod"],
    };
    const errors = validateCheckout(clean, vendor.payOnDeliveryEnabled);
    if (Object.keys(errors).length > 0) {
      return { ok: false, errors };
    }
    // Stop order flooding: per visitor, and per shop across all visitors
    const ip = await getClientIp();
    if (
      !(await rateLimit(`order-ip:${ip}`, 30, 15 * 60)) ||
      !(await rateLimit(`order-shop:${vendor.id}`, 300, 60 * 60))
    ) {
      return {
        ok: false,
        message:
          "Too many orders right now. Please wait a few minutes and try again.",
      };
    }
    // Only ids and whole-number quantities are trusted from the cart
    const merged = new Map<string, number>();
    for (const line of Array.isArray(rawLines) ? rawLines : []) {
      if (!line || typeof line.itemId !== "string") continue;
      if (
        !Number.isInteger(line.quantity) ||
        line.quantity < 1 ||
        line.quantity > MAX_QTY
      ) {
        return { ok: false, message: "One of the quantities is not valid." };
      }
      merged.set(
        line.itemId,
        Math.min((merged.get(line.itemId) ?? 0) + line.quantity, MAX_QTY),
      );
    }
    if (merged.size > 200) {
      return { ok: false, message: "Your cart has too many different items." };
    }

    const lines: CartLine[] = [...merged].map(([itemId, quantity]) => ({
      itemId,
      quantity,
    }));
    if (lines.length === 0)
      return { ok: false, message: "Your cart is empty." };

    // Real prices come from the database
    const dbItems = await prisma.menuItem.findMany({
      where: { vendorId: vendor.id, id: { in: lines.map((l) => l.itemId) } },
    });
    const items: MenuItem[] = dbItems.map((i) => ({
      id: i.id,
      categoryId: i.categoryId,
      name: i.name,
      description: i.description,
      priceKobo: i.priceKobo,
      image: i.image,
      isAvailable: i.isAvailable,
      isPopular: i.isPopular,
      prepInfo: i.prepInfo ?? undefined,
    }));

    const resolved = resolveLines(lines, items);
    if (resolved.length !== lines.length) {
      return {
        ok: false,
        message:
          "Some items in your cart are no longer available. Please review your cart.",
      };
    }
    const totals = calculateTotals(
      resolved,
      vendor.deliveryFeeKobo,
      vendor.serviceFeeKobo,
    );

    const counter = await prisma.vendor.update({
      where: { id: vendor.id },
      data: { lastOrderNumber: { increment: 1 } },
      select: { lastOrderNumber: true },
    });

    const order = await prisma.order.create({
      data: {
        vendorId: vendor.id,
        orderNumber: counter.lastOrderNumber,
        customerName: clean.fullName.trim(),
        phone: clean.phone.replace(/[\s-]/g, ""),
        email: clean.email.trim() || null,
        address: clean.address.trim(),
        instructions: clean.note.trim() || null,
        paymentMethod:
          clean.paymentMethod === "pay_on_delivery" ? "ON_DELIVERY" : "ONLINE",
        subtotalKobo: BigInt(totals.subtotalKobo),
        deliveryFeeKobo: totals.deliveryFeeKobo,
        serviceFeeKobo: totals.serviceFeeKobo,
        totalKobo: BigInt(totals.totalKobo),
        items: {
          create: resolved.map((l) => ({
            menuItemId: l.item.id,
            nameSnapshot: l.item.name,
            unitPriceKobo: l.item.priceKobo,
            quantity: l.quantity,
          })),
        },
      },
      select: { id: true, orderNumber: true, totalKobo: true },
    });
    if (clean.paymentMethod !== "pay_on_delivery") {
      try {
        const reference = newReference(order.orderNumber);
        await prisma.payment.create({
          data: { reference, orderId: order.id, amountKobo: order.totalKobo },
        });

        const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

        const paymentUrl = await startPayment({
          reference,
          email: clean.email.trim() || `order-${order.orderNumber}@example.com`,
          amountKobo: Number(order.totalKobo),
          callbackUrl: `${siteUrl}${shopPath(vendor.slug, "/payment")}`,
          orderNumber: order.orderNumber,
        });
        return {
          ok: true,
          orderNumber: order.orderNumber,
          totalKobo: Number(order.totalKobo),
          paymentUrl,
        };
      } catch (error) {
        console.error("could not start payment", error);
        await prisma.order.delete({ where: { id: order.id } }).catch(() => {});
        return {
          ok: false,
          message:
            "We could not start the payment. Please try again or choose pay on delivery.",
        };
      }
    }

    await sendNewOrderEmail(order.id);
    return {
      ok: true,
      orderNumber: order.orderNumber,
      totalKobo: Number(order.totalKobo),
    };
  } catch (error) {
    console.error("placeOrder failed", error);
    return {
      ok: false,
      message: "We could not place your order. Please try again.",
    };
  }
}
