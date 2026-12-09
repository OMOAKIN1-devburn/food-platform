"use client";

import Link from "next/link";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useShop } from "@/components/shop/ShopProvider";
import { shopPath } from "@/lib/shop-path";

export function Header() {
  const { count } = useCart();
  const { vendor } = useShop();
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <Link href={shopPath(vendor.slug)} className="flex items-center gap-2 font-display text-xl">
          <UtensilsCrossed className="size-5 text-chili" aria-hidden />
          {vendor.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href={shopPath(vendor.slug, "/menu")} className="transition-colors hover:text-chili">
            Menu
          </Link>
          <Link
            href={shopPath(vendor.slug, "/cart")}
            aria-label={`Cart, ${count} items`}
            className="flex items-center gap-1.5 transition-colors hover:text-chili"
          >
            <ShoppingBag className="size-5" aria-hidden />
            {count > 0 && (
              <span className="min-w-5 bg-chili px-1 text-center text-xs text-cream">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}