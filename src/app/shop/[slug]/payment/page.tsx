import Link from "next/link";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { settlePayment, type PaymentResult } from "@/lib/payments";
import { formatNaira } from "@/lib/format";
import { shopPath } from "@/lib/shop-path";
import { buttonClass } from "@/components/ui/Button";
import { ClearCartOnSuccess } from "./ClearCartOnSuccess";

export const metadata = { title: "Payment" };

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ reference?: string; trxref?: string }>;
};

export default async function PaymentPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const query = await searchParams;
  const reference = String(query.reference ?? query.trxref ?? "");

  let result: PaymentResult = { state: "unknown" };
  if (reference) {
    try {
      result = await settlePayment(reference, "verify");
    } catch (error) {
      console.error("payment check failed", error);
      result = { state: "pending" };
    }
  }
  if (result.slug && result.slug !== slug) result = { state: "unknown" };

  const paid = result.state === "paid";
  const pending = result.state === "pending";

  const view = paid
    ? {
        Icon: CheckCircle2,
        tone: "text-palm",
        border: "border-palm",
        title: `Payment received. Order #${result.orderNumber}`,
        text: `Total: ${formatNaira(result.totalKobo ?? 0)}. The kitchen has your order.`,
      }
    : pending
      ? {
          Icon: Clock,
          tone: "text-muted",
          border: "border-line",
          title: "Waiting for payment confirmation",
          text: "This can take a moment. If you already paid, check again shortly.",
        }
      : {
          Icon: XCircle,
          tone: "text-chili",
          border: "border-chili",
          title: "Payment not completed",
          text: "The payment did not go through. Go back to checkout to try again.",
        };

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
      {paid && <ClearCartOnSuccess />}
      <div
        role="status"
        className={`flex gap-3 border bg-white p-5 ${view.border}`}
      >
        <view.Icon
          className={`mt-0.5 size-6 shrink-0 ${view.tone}`}
          aria-hidden
        />
        <div>
          <h1 className="text-2xl">{view.title}</h1>
          <p className="mt-2 text-base text-muted">{view.text}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {pending && reference && (
              <Link
                href={shopPath(
                  slug,
                  `/payment?reference=${encodeURIComponent(reference)}`,
                )}
                className={buttonClass("primary", "")}
              >
                Check again
              </Link>
            )}
            <Link
              href={shopPath(slug, paid ? "/menu" : "/checkout")}
              className={buttonClass(paid ? "primary" : "secondary", "")}
            >
              {paid ? "Back to the menu" : "Back to checkout"}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
