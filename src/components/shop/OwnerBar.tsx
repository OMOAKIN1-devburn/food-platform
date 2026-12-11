import Link from "next/link";
import { getOwnShopSlug } from "@/lib/auth";

// Only the shop's owner sees this bar. Customers never do.
export async function OwnerBar({ slug }: { slug: string }) {
  const own = await getOwnShopSlug();
  if (own !== slug) return null;
  return (
    <div className="bg-ink text-cream">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-2 text-sm">
        <span>You are viewing your shop as a customer</span>
        <Link href="/dashboard" className="font-medium underline">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}