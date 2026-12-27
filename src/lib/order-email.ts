import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/format";

export async function sendNewOrderEmail(orderId: string) {
  try {
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    if (!user || !pass) return;

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      select: {
        orderNumber: true,
        totalKobo: true,
        email: true,
        items: { select: { nameSnapshot: true, quantity: true } },
        vendor: { select: { name: true, authUserId: true } },
      },
    });
    if (!order) return;

    const mail = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 5000,
      socketTimeout: 5000,
    });
    const from = `KitchenLink <${user}>`;
    const total = formatNaira(Number(order.totalKobo));
    const items = order.items
      .map((i) => `${i.quantity} x ${i.nameSnapshot}`)
      .join("\n");

    if (order.email) {
      await mail.sendMail({
        from,
        to: order.email,
        subject: `Order #${order.orderNumber} received`,
        text: `Thank you for your order.\n\nShop: ${order.vendor.name}\nOrder number: #${order.orderNumber}\n${items}\nTotal: ${total}\n\nYou got this email because this address was entered at checkout on KitchenLink.`,
      });
    }

    if (order.vendor.authUserId) {
      const rows = await prisma.$queryRaw<{ email: string | null }[]>`
    SELECT email FROM auth.users WHERE id = ${order.vendor.authUserId}::uuid`;
      const to = rows[0]?.email;
      if (to) {
        await mail.sendMail({
          from,
          to,
          subject: `${order.vendor.name}: order #${order.orderNumber}`,
          text: `Hello,\n\nA customer placed an order at ${order.vendor.name}.\n\n${items}\nTotal: ${total}\n\nSign in to your KitchenLink dashboard to view it.`,
        });
      }
    }
  } catch (error) {
    console.error("order email failed", error);
  }
}
