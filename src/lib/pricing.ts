import type { CartLine, MenuItem } from "./types";

export type ResolvedLine = {
  item: MenuItem;
  quantity: number;
  lineTotalKobo: number;
};

export type Totals = {
  subtotalKobo: number;
  deliveryFeeKobo: number;
  serviceFeeKobo: number;
  totalKobo: number;
};

// Turns cart lines (id + quantity only) into priced lines using trusted menu data.
export function resolveLines(
  lines: CartLine[],
  items: MenuItem[],
): ResolvedLine[] {
  const byId = new Map(items.map((item) => [item.id, item]));
  const resolved: ResolvedLine[] = [];
  for (const line of lines) {
    const item = byId.get(line.itemId);
    if (!item || !item.isAvailable) continue;
    resolved.push({
      item,
      quantity: line.quantity,
      lineTotalKobo: item.priceKobo * line.quantity,
    });
  }
  return resolved;
}

// Phase 4 will call this same function on the server with database prices.
export function calculateTotals(
  lines: ResolvedLine[],
  deliveryFeeKobo: number,
  serviceFeeKobo: number,
): Totals {
  const subtotalKobo = lines.reduce((sum, l) => sum + l.lineTotalKobo, 0);
  const hasItems = lines.length > 0;
  const delivery = hasItems ? deliveryFeeKobo : 0;
  const service = hasItems ? serviceFeeKobo : 0;
  return {
    subtotalKobo,
    deliveryFeeKobo: delivery,
    serviceFeeKobo: service,
    totalKobo: subtotalKobo + delivery + service,
  };
}
