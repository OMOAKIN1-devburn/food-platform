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

    if (order.email) {
      await mail.sendMail({
        from,
        to: order.email,
        subject: `Order #${order.orderNumber} received`,
        text: `Your order of ${total} has been sent to ${order.vendor.name}.`,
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
          subject: `New order #${order.orderNumber}`,
          text: `${order.vendor.name} has a new order: ${total}.\n\n${process.env.SITE_URL}/dashboard/orders`,
        });
      }
    }
  } catch (error) {
    console.error("order email failed", error);
  }
}
