"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useShop } from "@/components/shop/ShopProvider";
import { calculateTotals, resolveLines } from "@/lib/pricing";
import { formatNaira } from "@/lib/format";
import { shopPath } from "@/lib/shop-path";

export function CartBar() {
  const { menuItems, vendor } = useShop();
  const pathname = usePathname();
  const { lines, ready } = useCart();
  const resolved = resolveLines(lines, menuItems);

  if (!ready || resolved.length === 0) return null;
  if (pathname.endsWith("/cart") || pathname.endsWith("/checkout")) return null;

  const count = resolved.reduce((sum, l) => sum + l.quantity, 0);
  const totals = calculateTotals(resolved, vendor.deliveryFeeKobo, vendor.serviceFeeKobo);

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-cream p-3 md:hidden">
      <Link
       href={shopPath(vendor.slug, "/cart")}
        className="flex items-center justify-between bg-chili px-5 py-3.5 text-cream"
      >
        <span className="flex items-center gap-2 text-sm font-medium">
          <ShoppingBag className="size-5" aria-hidden />
          View cart · {count} {count === 1 ? "item" : "items"}
        </span>
        <span className="font-semibold tabular-nums">{formatNaira(totals.subtotalKobo)}</span>
      </Link>
    </div>
  );
}