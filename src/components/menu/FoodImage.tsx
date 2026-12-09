import Image from "next/image";
import { UtensilsCrossed } from "lucide-react";

type Props = {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function FoodImage({ src, alt, className = "", sizes = "112px", priority = false }: Props) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover saturate-[1.12] contrast-[1.04]" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-line">
          <UtensilsCrossed className="size-8" aria-hidden />
        </div>
      )}
    </div>
  );
}