import { formatNaira } from "@/lib/format";
import type { MenuItem } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";
import { FoodImage } from "./FoodImage";

export function FeaturedItem({ item }: { item: MenuItem }) {
  return (
    <li className="flex flex-col">
      <FoodImage
        src={item.image}
        alt={item.name}
        className="aspect-[4/3] w-full"
        sizes="(min-width: 768px) 33vw, 50vw"
      />
      <div className="flex-1">
        <h3 className="mt-3 text-lg leading-snug">{item.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{item.description}</p>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold tabular-nums">{formatNaira(item.priceKobo)}</span>
        <AddToCartButton item={item} />
      </div>
    </li>
  );
}