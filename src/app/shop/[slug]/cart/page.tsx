"use client";

import { Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useShop } from "@/components/shop/ShopProvider";
import { calculateTotals, resolveLines } from "@/lib/pricing";
import { formatNaira } from "@/lib/format";
import { FoodImage } from "@/components/menu/FoodImage";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { QuantityStepper } from "@/components/cart/QuantityStepper";
import { Button } from "@/components/ui/Button";
import { LinkButton } from "@/components/ui/LinkButton";
import { shopPath } from "@/lib/shop-path";

export default function CartPage() {
  const { lines, ready, setQuantity, clear } = useCart();
  const { menuItems, vendor } = useShop();
  const resolved = resolveLines(lines, menuItems);
  const totals = calculateTotals(resolved, vendor.deliveryFeeKobo, vendor.serviceFeeKobo);

  if (!ready) {
    return (
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
        <p className="text-muted">Loading your cart…</p>
      </main>
    );
  }

  if (resolved.length === 0) {
    return (
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
        <h1 className="text-3xl">Your cart is empty</h1>
        <p className="mt-2 text-muted">Add something from the menu to get started.</p>
        <LinkButton href={shopPath(vendor.slug, "/menu")} className="mt-6">
          Browse the menu
        </LinkButton>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
      <h1 className="text-3xl">Your cart</h1>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <ul>
          {resolved.map(({ item, quantity, lineTotalKobo }) => (
            <li key={item.id} className="flex gap-4 border-b border-line py-5">
              <FoodImage src={item.image} alt={item.name} className="size-16 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-3">
                  <h2 className="text-base">{item.name}</h2>
                  <span className="font-medium tabular-nums">{formatNaira(lineTotalKobo)}</span>
                </div>
                <p className="text-sm text-muted">{formatNaira(item.priceKobo)} each</p>
                <div className="mt-3 flex items-center justify-between">
                  <QuantityStepper
                    value={quantity}
                    onChange={(q) => setQuantity(item.id, q)}
                    label={item.name}
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, 0)}
                    className="flex items-center gap-1 text-sm text-muted transition-colors hover:text-chili"
                  >
                    <Trash2 className="size-4" aria-hidden /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="space-y-4">
          <OrderSummary totals={totals} />
          {vendor.isOpen ? (
            <LinkButton href={shopPath(vendor.slug, "/checkout")} className="w-full">
              Continue to checkout
            </LinkButton>
          ) : (
            <p className="text-sm text-chili">
              {vendor.name} is closed right now, so checkout is unavailable.
            </p>
          )}
          <Button variant="ghost" className="w-full" onClick={clear}>
            Clear cart
          </Button>
        </div>
      </div>
    </main>
  );
}
