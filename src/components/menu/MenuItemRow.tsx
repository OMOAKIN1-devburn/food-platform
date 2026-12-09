import { Clock } from "lucide-react";
import { formatNaira } from "@/lib/format";
import type { MenuItem } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";
import { FoodImage } from "./FoodImage";

export function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="flex gap-4 border-b border-line py-5">
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-lg">{item.name}</h3>
        <p className="mt-1 text-sm text-muted">{item.description}</p>
        {item.prepInfo && (
          <p className="mt-1 flex items-center gap-1 text-xs text-muted">
            <Clock className="size-3" aria-hidden /> {item.prepInfo}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <span className="font-semibold tabular-nums">{formatNaira(item.priceKobo)}</span>
          <AddToCartButton item={item} />
        </div>
      </div>
      <FoodImage
        src={item.image}
        alt={item.name}
        className="size-28 shrink-0 sm:size-36"
        sizes="144px"
      />
    </li>
  );
}