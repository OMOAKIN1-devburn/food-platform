import { AutoScrollRow } from "@/components/menu/AutoScrollRow";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike, Clock, CreditCard, MapPin, MessageCircle, Truck, UtensilsCrossed } from "lucide-react";
import { requireShop } from "@/lib/shop";
import { formatNaira } from "@/lib/format";
import { FeaturedItem } from "@/components/menu/FeaturedItem";
import { buttonClass } from "@/components/ui/Button";
import { LinkButton } from "@/components/ui/LinkButton";
import { shopPath } from "@/lib/shop-path";

const HERO_BLUR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Crect width='1' height='1' fill='%23a8764f'/%3E%3C/svg%3E";

const steps = [
  { title: "Choose your food", text: "Browse the menu and add what you want to your cart." },
  { title: "Check out", text: "Enter your delivery details and pick how you want to pay." },
  { title: "Get it delivered", text: "We prepare your order and bring it to your door." },
];

export default async function Home({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { categories, menuItems, vendor } = await requireShop(slug);
  const popular = menuItems.filter((i) => i.isPopular && i.isAvailable);
  const sorted = [...categories].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <main className="flex-1">
      <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden bg-[#7a4e32] md:min-h-[600px]">
        {vendor.heroImage && (
          <Image
            src={vendor.heroImage}
            alt={`Food from ${vendor.name}`}
            fill
            priority
            quality={80}
            placeholder="blur"
            blurDataURL={HERO_BLUR}
            sizes="100vw"
            className="-z-10 object-cover saturate-[1.12] contrast-[1.04]"
          />
        )}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/70 to-ink/30"
          aria-hidden
        />
        <div className="mx-auto w-full max-w-5xl px-5 pb-12 pt-32 text-cream md:pb-20">
          <p className="inline-flex items-center gap-2 bg-ink/75 px-4 py-2 text-base text-cream backdrop-blur-sm">
            <span
              className={`size-2 rounded-full ${vendor.isOpen ? "bg-leaf" : "bg-chili"}`}
              aria-hidden
            />
            {vendor.isOpen ? "Open now" : "Closed right now"} · {vendor.hours}
          </p>
          <h1 className="mt-5 max-w-2xl text-5xl leading-[1.05] md:text-7xl [text-shadow:0_2px_12px_rgb(0_0_0/0.5)]">
            {vendor.headline}
          </h1>
          <p className="mt-4 max-w-lg text-lg text-cream md:text-xl [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">{vendor.subheadline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={shopPath(vendor.slug, "/menu")}>
              Explore menu <ArrowRight className="size-4" aria-hidden />
            </LinkButton>
            <a
              href={`https://wa.me/${vendor.whatsapp}`}
              className="inline-flex items-center justify-center gap-2 border border-cream px-5 py-3 text-base font-medium text-cream transition-colors hover:bg-cream/10"
            >
              <MessageCircle className="size-4" aria-hidden /> Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-2xl md:text-3xl">Browse by category</h2>
        <AutoScrollRow className="category-row -mx-5 mt-6 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {sorted.map((c) => {
            const image = menuItems.find((i) => i.categoryId === c.id && i.image)?.image ?? null;
            return (
              <li key={c.id} className="w-40 shrink-0 snap-start md:w-auto">
                <Link
                  href={shopPath(vendor.slug, `/menu#${c.id}`)}
                  className="group relative block aspect-[4/5] overflow-hidden bg-sand"
                >
                  {image && (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 20vw, 160px"
                      className="object-cover saturate-[1.12] transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <span
                    className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent"
                    aria-hidden
                  />
                  <span className="absolute inset-x-0 bottom-0 p-3 font-display text-lg leading-tight text-cream">
                    {c.name}
                  </span>
                </Link>
              </li>
            );
          })}
       </AutoScrollRow>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 py-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl md:text-3xl">Popular right now</h2>
            <Link href={shopPath(vendor.slug, "/menu")} className="flex items-center gap-1 text-base text-chili">
              Full menu <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="popular-grid mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
            {popular.map((item) => (
              <FeaturedItem key={item.id} item={item} />
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-sand">
        <div className="mx-auto max-w-5xl px-5 py-14">
          <h2 className="text-2xl md:text-3xl">How ordering works</h2>
          <ol className="mt-8 grid gap-10 text-center md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = [UtensilsCrossed, CreditCard, Bike][i];
              return (
              <li key={s.title}>
                <span className="mx-auto grid size-28 place-items-center rounded-full bg-chili/10">
                <Icon className="size-12 text-chili" aria-hidden />
                </span>
                <h3 className="mt-4 text-xl">{i + 1}. {s.title}</h3>
                <p className="mx-auto mt-1 max-w-xs text-base text-muted">{s.text}</p></li>
                );
                })}
                </ol>
                </div>
                </section>
                <section>
                  <div className="mx-auto grid max-w-5xl gap-8 px-5 py-14 md:grid-cols-2">
                    <div>
                      <h2 className="text-2xl md:text-3xl">Delivery and contact</h2>
                      <p className="mt-3 max-w-sm text-muted">
                        Order online, pay online or on delivery, and we bring it to your door.
                        </p>
                        <a href={`https://wa.me/${vendor.whatsapp}`} className={buttonClass("primary", "mt-6")}>
                        <MessageCircle className="size-4" aria-hidden /> Message us on WhatsApp
                        </a>
                        </div>
                        <ul className="space-y-4 text-base">
                          <li className="flex items-start gap-3">
                            <Truck className="mt-0.5 size-5 text-chili" aria-hidden />
                            Delivery fee: {formatNaira(vendor.deliveryFeeKobo)}
                            </li>
                            <li className="flex items-start gap-3">
                              <Clock className="mt-0.5 size-5 text-chili" aria-hidden />
                              {vendor.hours}
                              </li>
                              <li className="flex items-start gap-3">
                                <MapPin className="mt-0.5 size-5 text-chili" aria-hidden />
                                {vendor.address}
                                </li>
                                </ul>
                                </div>
                                </section>
                                </main>
                                );
                              }