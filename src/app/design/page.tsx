import { UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/Button";

const colours = [
  ["cream", "bg-cream"],
  ["sand", "bg-sand"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["line", "bg-line"],
  ["chili", "bg-chili"],
  ["turmeric", "bg-turmeric"],
  ["palm", "bg-palm"],
] as const;

export const metadata = { title: "Design system" };

export default function DesignPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-14 px-6 py-16">
      <header className="flex items-center gap-3">
        <UtensilsCrossed className="size-6 text-chili" aria-hidden />
        <h1 className="text-3xl">Design system</h1>
      </header>

      <section>
        <h2 className="mb-4 text-xl">Colour</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colours.map(([name, cls]) => (
            <li key={name}>
              <div className={`h-16 border border-line ${cls}`} />
              <p className="mt-1 text-sm">{name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl">Typography</h2>
        <p className="font-display text-5xl">Fraunces, headings</p>
        <p className="text-lg">DM Sans, body text for menus, forms and dashboards.</p>
        <p className="text-sm text-muted">Small supporting text in muted ink.</p>
      </section>

      <section>
        <h2 className="mb-4 text-xl">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Order now</Button>
          <Button variant="secondary">Explore menu</Button>
          <Button variant="ghost">Cancel</Button>
          <Button disabled>Processing</Button>
        </div>
      </section>
    </main>
  );
}