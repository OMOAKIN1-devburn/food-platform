import { formatNaira } from "@/lib/format";
import type { ResolvedLine, Totals } from "@/lib/pricing";

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? "text-base font-semibold" : ""}`}>
      <dt>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}

export function OrderSummary({ totals, lines }: { totals: Totals; lines?: ResolvedLine[] }) {
  return (
    <section aria-label="Order summary" className="bg-sand p-5">
      <h2 className="text-xl">Order summary</h2>
      {lines && (
        <ul className="mt-4 space-y-2 text-sm">
          {lines.map((l) => (
            <li key={l.item.id} className="flex justify-between gap-3">
              <span>
                {l.quantity} × {l.item.name}
              </span>
              <span className="tabular-nums">{formatNaira(l.lineTotalKobo)}</span>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
        <Row label="Subtotal" value={formatNaira(totals.subtotalKobo)} />
        <Row label="Delivery fee" value={formatNaira(totals.deliveryFeeKobo)} />
        {totals.serviceFeeKobo > 0 && (
          <Row label="Service fee" value={formatNaira(totals.serviceFeeKobo)} />
        )}
        <Row label="Total" value={formatNaira(totals.totalKobo)} strong />
      </dl>
    </section>
  );
}
