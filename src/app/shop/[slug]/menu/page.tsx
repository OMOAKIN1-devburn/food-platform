import { MenuItemRow } from "@/components/menu/MenuItemRow";
import { requireShop } from "@/lib/shop";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { vendor } = await requireShop(slug);

  return {
    title: "Menu",
    description: `Browse the full menu from ${vendor.name} and order online.`,
  };
}

export default async function MenuPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { categories, menuItems } = await requireShop(slug);

  const sorted = [...categories].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-5xl px-5 pt-10">
        <h1 className="text-3xl md:text-4xl">Menu</h1>
        <p className="mt-2 text-muted">Choose your food, add it to your cart, and check out.</p>
      </div>

      <nav
        aria-label="Menu categories"
        className="sticky top-[53px] z-10 mt-6 border-y border-line bg-cream"
      >
        <ul className="mx-auto flex max-w-5xl gap-6 overflow-x-auto px-5 py-3 text-sm whitespace-nowrap">
          {sorted.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="transition-colors hover:text-chili">
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-5xl px-5">
        {sorted.map((c) => {
          const items = menuItems.filter((i) => i.categoryId === c.id);
          if (items.length === 0) return null;
          return (
            <section key={c.id} id={c.id} className="scroll-mt-28 pt-10">
              <h2 className="text-2xl">{c.name}</h2>
              <ul className="mt-2">
                {items.map((item) => (
                  <MenuItemRow key={item.id} item={item} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}