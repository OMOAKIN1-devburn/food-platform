import { Suspense } from "react";
import { requireVendor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/format";
import { orderIsVisible } from "@/lib/orders";

const DAY_MS = 24 * 60 * 60 * 1000;
const LAGOS_OFFSET_MS = 60 * 60 * 1000; // Lagos is UTC+1, no daylight saving

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
});

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line bg-white p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl">{value}</p>
    </div>
  );
}

async function Overview() {
  const { vendor } = await requireVendor();
  const startOfToday = new Date(
    Math.floor((Date.now() + LAGOS_OFFSET_MS) / DAY_MS) * DAY_MS - LAGOS_OFFSET_MS,
  );

  const [newCount, todayCount, todaySales, recent] = await Promise.all([
    prisma.order.count({ where: { vendorId: vendor.id, ...orderIsVisible, status: "NEW" } }),
    prisma.order.count({
      where: { vendorId: vendor.id, ...orderIsVisible, createdAt: { gte: startOfToday } },
    }),
    prisma.order.aggregate({
      where: {
        vendorId: vendor.id,
        ...orderIsVisible,
        createdAt: { gte: startOfToday },
        status: { not: "CANCELLED" },
      },
      _sum: { totalKobo: true },
    }),
    prisma.order.findMany({
      where: { vendorId: vendor.id, ...orderIsVisible },
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        id: true,
        orderNumber: true,
        customerName: true,
        totalKobo: true,
        status: true,
        paymentMethod: true,
        createdAt: true,
      },
    }),
  ]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat label="New orders" value={String(newCount)} />
        <Stat label="Orders today" value={String(todayCount)} />
        <Stat
          label="Sales today"
          value={formatNaira(Number(todaySales._sum.totalKobo ?? 0))}
        />
      </div>

      <h2 className="mt-10 text-2xl">Latest orders</h2>
      {recent.length === 0 ? (
        <p className="mt-3 text-base text-muted">No orders yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line border border-line bg-white">
          {recent.map((o) => (
            <li
              key={o.id}
              className="flex flex-wrap items-center justify-between gap-2 p-4"
            >
              <div>
                <p className="text-base font-medium">
                  #{o.orderNumber} · {o.customerName}
                </p>
                <p className="text-sm text-muted">
                  {dateFormat.format(o.createdAt)} ·{" "}
                  {o.paymentMethod === "ON_DELIVERY" ? "Pay on delivery" : "Pay online"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold tabular-nums">
                  {formatNaira(Number(o.totalKobo))}
                </p>
                <p className="text-sm capitalize text-muted">
                  {o.status.replace(/_/g, " ").toLowerCase()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="text-base text-muted">Loading orders...</p>}>
      <Overview />
    </Suspense>
  );
}
