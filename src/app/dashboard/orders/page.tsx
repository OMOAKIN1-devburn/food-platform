import { ClearFinished } from "./ClearFinished";
import { Suspense } from "react";
import { requireVendor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/format";
import { OrderActions } from "./OrderActions";
import { orderIsVisible } from "@/lib/orders";

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
});

const STATUS_LABEL: Record<string, string> = {
  NEW: "New",
  CONFIRMED: "Accepted",
  PREPARING: "Preparing",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

function loadOrders(vendorId: string) {
  return prisma.order.findMany({
    where: { vendorId, ...orderIsVisible },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { items: true },
  });
}
type OrderRow = Awaited<ReturnType<typeof loadOrders>>[number];

function OrderCard({ o }: { o: OrderRow }) {
  return (
    <li className="border border-line bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-lg font-medium">
            #{o.orderNumber} · {o.customerName}
          </p>
          <p className="text-sm text-muted">
            {dateFormat.format(o.createdAt)} ·{" "}
            {o.paymentMethod === "ON_DELIVERY" ? "Pay on delivery" : "Paid online"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold tabular-nums">
            {formatNaira(Number(o.totalKobo))}
          </p>
          <span
            className={`mt-1 inline-block px-2 py-0.5 text-sm ${
              o.status === "NEW" ? "bg-chili text-cream" : "bg-sand"
            }`}
          >
            {STATUS_LABEL[o.status] ?? o.status}
          </span>
        </div>
      </div>

      <ul className="mt-3 space-y-1 text-base">
        {o.items.map((i) => (
          <li key={i.id}>
            {i.quantity} × {i.nameSnapshot}
          </li>
        ))}
      </ul>

      <div className="mt-3 text-base">
        <p>{o.address}</p>
        {o.instructions && (
          <p className="text-muted">Note: {o.instructions}</p>
        )}
        <p>
          <a href={`tel:${o.phone}`} className="text-chili underline">
            {o.phone}
          </a>
        </p>
      </div>

      <OrderActions orderId={o.id} status={o.status} />
    </li>
  );
}

async function OrdersList() {
  const { vendor } = await requireVendor();
  const orders = await loadOrders(vendor.id);
  const active = orders.filter(
    (o) => o.status !== "DELIVERED" && o.status !== "CANCELLED",
  );
  const finished = orders.filter(
    (o) => o.status === "DELIVERED" || o.status === "CANCELLED",
  );

  return (
    <>
      <h2 className="text-2xl">Active orders</h2>
      {active.length === 0 ? (
        <p className="mt-3 text-base text-muted">No active orders right now.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {active.map((o) => (
            <OrderCard key={o.id} o={o} />
          ))}
        </ul>
      )}

      {finished.length > 0 && (
        <>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl">Completed and cancelled</h2>
            <ClearFinished />
            </div>
          <ul className="mt-4 space-y-4">
            {finished.map((o) => (
              <OrderCard key={o.id} o={o} />
            ))}
          </ul>
        </>
      )}
    </>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<p className="text-base text-muted">Loading orders...</p>}>
      <OrdersList />
    </Suspense>
  );
}