import { isValidSignature, settlePayment } from "@/lib/payments";

export async function POST(request: Request) {
  if (!process.env.PAYSTACK_SECRET_KEY) {
    return new Response("Not configured", { status: 500 });
  }

  const raw = await request.text();
  const signature = request.headers.get("x-paystack-signature") ?? "";
  if (!isValidSignature(raw, signature)) {
    return new Response("Invalid signature", { status: 401 });
  }

  let event: { event?: string; data?: { reference?: string } };
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  if (event.event === "charge.success" && event.data?.reference) {
    try {
      const result = await settlePayment(event.data.reference, "webhook");
      if (result.state === "pending") {
        return new Response("Try again", { status: 500 });
      }
    } catch (error) {
      console.error("webhook failed", error);
      // An error tells Paystack to send it again later.
      return new Response("Try again", { status: 500 });
    }
  }
  return new Response("ok", { status: 200 });
}
