"use client";

import { Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { MenuItem } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/cart/QuantityStepper";

export function AddToCartButton({ item }: { item: MenuItem }) {
  const { quantityOf, setQuantity } = useCart();
  const quantity = quantityOf(item.id);

  if (!item.isAvailable) {
    return <span className="text-sm text-muted">Sold out</span>;
  }
  if (quantity === 0) {
    return (
      <Button variant="secondary" className="py-2" onClick={() => setQuantity(item.id, 1)}>
        <Plus className="size-4" aria-hidden /> Add
      </Button>
    );
  }
  return (
    <QuantityStepper
      value={quantity}
      onChange={(q) => setQuantity(item.id, q)}
      label={item.name}
    />
  );
}