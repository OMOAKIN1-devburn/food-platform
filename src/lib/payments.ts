import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { prisma } from "@/lib/prisma";
import { sendNewOrderEmail } from "@/lib/order-email";

const PAYSTACK = "https://api.paystack.co";

function secretKey() {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("PAYSTACK_SECRET_KEY is missing in .env");
  return key;
}

export function newReference(orderNumber: number) {
  return `fp_${orderNumber}_${randomBytes(6).toString("hex")}`;
}

export function isValidSignature(rawBody: string, signature: string) {
  const expected = createHmac("sha512", secretKey())
    .update(rawBody)
    .digest("hex");
  return (
    expected.length === signature.length &&
    timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  );
}

// Ask Paystack for a payment page. Returns the page address.
export async function startPayment(args: {
  reference: string;
  email: string;
  amountKobo: number;
  callbackUrl: string;
  orderNumber: number;
}): Promise<string> {
  const res = await fetch(`${PAYSTACK}/transaction/initialize`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: args.email,
      amount: args.amountKobo,
      currency: "NGN",
      reference: args.reference,
      callback_url: args.callbackUrl,
      metadata: { orderNumber: args.orderNumber },
    }),
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok || !json?.status || !json?.data?.authorization_url) {
    throw new Error(
      `Paystack initialize failed: ${json?.message ?? res.status}`,
    );
  }
  return json.data.authorization_url as string;
}

type PaystackTransaction = {
  status: string;
  amount: number;
  currency: string;
  reference: string;
};

async function fetchTransaction(reference: string) {
  try {
    const res = await fetch(
      `${PAYSTACK}/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: { Authorization: `Bearer ${secretKey()}` },
        cache: "no-store",
      },
    );
    const json = await res.json();
    if (!res.ok || !json?.status) return null;
    return json.data as PaystackTransaction;
  } catch {
    return null;
  }
}

async function recordEvent(
  reference: string,
  source: string,
  eventType: string,
  payload: unknown,
) {
  try {
    await prisma.paymentEvent.create({
      data: {
        reference,
        source,
        eventType,
        payload: JSON.parse(JSON.stringify(payload ?? {})),
      },
    });
  } catch (error) {
    console.error("recordEvent failed", error);
  }
}

export type PaymentResult = {
  state: "paid" | "pending" | "failed" | "unknown";
  orderNumber?: number;
  totalKobo?: number;
  slug?: string;
};

// Used by the return page AND the webhook. Safe to run any number of times:
// the order is only marked paid once.
export async function settlePayment(
  reference: string,
  source: "verify" | "webhook",
): Promise<PaymentResult> {
  const payment = await prisma.payment.findUnique({
    where: { reference },
    include: {
      order: {
        select: {
          orderNumber: true,
          totalKobo: true,
          vendor: { select: { slug: true } },
        },
      },
    },
  });
  if (!payment) return { state: "unknown" };

  const info = {
    orderNumber: payment.order.orderNumber,
    totalKobo: Number(payment.order.totalKobo),
    slug: payment.order.vendor.slug,
  };
  if (payment.status === "PAID") return { state: "paid", ...info };

  // Never trust the browser or the notification alone: ask Paystack.
  const tx = await fetchTransaction(reference);
  await recordEvent(reference, source, tx?.status ?? "no-response", tx);
  if (!tx) return { state: "pending", ...info };

  if (tx.status === "success") {
    if (BigInt(tx.amount) !== payment.amountKobo || tx.currency !== "NGN") {
      await recordEvent(reference, source, "amount-mismatch", tx);
      await prisma.payment.updateMany({
        where: { reference, status: "PENDING" },
        data: { status: "FAILED" },
      });
      return { state: "failed", ...info };
    }
    let firstTime = false;
    await prisma.$transaction(async (db) => {
      const changed = await db.payment.updateMany({
        where: { reference, status: { not: "PAID" } },
        data: { status: "PAID", paidAt: new Date() },
      });
      if (changed.count === 1) {
        firstTime = true;
        await db.order.update({
          where: { id: payment.orderId },
          data: { paymentStatus: "PAID" },
        });
      }
    });
    if (firstTime) await sendNewOrderEmail(payment.orderId);
    return { state: "paid", ...info };
  }

  if (tx.status === "failed") {
    await prisma.payment.updateMany({
      where: { reference, status: "PENDING" },
      data: { status: "FAILED" },
    });
    return { state: "failed", ...info };
  }

  return { state: "pending", ...info };
}
