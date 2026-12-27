import { MapPin, MessageCircle, Phone } from "lucide-react";
import { requireShop } from "@/lib/shop";

export async function Footer({ slug }: { slug?: string }) {
  const { vendor } = await requireShop(slug);
  return (
    <footer className="mt-8 bg-ink text-cream">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 pb-24 pt-12 text-sm md:grid-cols-2 md:pb-12">
        <div>
          <p className="font-display text-2xl">{vendor.name}</p>
          <p className="mt-2 text-cream/70">{vendor.hours}</p>
        </div>
        <ul className="space-y-3">
          <li className="flex items-center gap-2">
            <Phone className="size-4 text-turmeric" aria-hidden /> {vendor.phone}
          </li>
          <li className="flex items-center gap-2">
            <MessageCircle className="size-4 text-turmeric" aria-hidden />
            <a href={`https://wa.me/${vendor.whatsapp}`} className="underline">
              Chat on WhatsApp
            </a>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 text-turmeric" aria-hidden /> {vendor.address}
          </li>
        </ul>
        <p className="text-xs text-cream/50 md:col-span-2 pb-20">Demo shop. Prices and photos are examples.</p>
      </div>
    </footer>
  );
}