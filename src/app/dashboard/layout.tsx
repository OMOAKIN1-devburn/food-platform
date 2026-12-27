import { Suspense } from "react";
import Link from "next/link";
import { Button, buttonClass } from "@/components/ui/Button";
import { getSession } from "@/lib/auth";
import { logout } from "../login/actions";
import { AutoRefresh } from "./AutoRefresh";
import { NewOrdersBadge } from "./NewOrdersBadge";
import { CopyShopLink } from "./CopyShopLink";
import { LegalLinks } from "@/components/legal/LegalPage";

async function DashboardHeader() {
  const { vendor, email } = await getSession();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
      <div>
        <p className="text-sm text-muted">Vendor dashboard</p>
        <p className="font-display text-xl">{vendor?.name ?? "No shop linked"}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted">{email}</span>
        {vendor && (
          <>
          <Link
          href={`/shop/${vendor.slug}`}
          className={buttonClass("primary", "py-2")}
          >
            View my shop
            </Link>
            <CopyShopLink slug={vendor.slug} />
            </>
          )}
        <form action={logout}>
          <Button type="submit" variant="secondary" className="py-2">
            Log out
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-5 py-8">
      <Suspense fallback={<div className="h-16 animate-pulse bg-line" />}>
        <DashboardHeader />
      </Suspense>
      <nav className="mt-4 flex gap-5 text-base font-medium">
        <Link href="/dashboard" className="hover:text-chili">
          Overview
        </Link>
        <Link href="/dashboard/orders" className="hover:text-chili">
        Orders
        <Suspense fallback={null}>
          <NewOrdersBadge />
          </Suspense>
          </Link>
        <Link href="/dashboard/menu" className="hover:text-chili">
          Menu
        </Link>
        <Link href="/dashboard/settings" className="hover:text-chili">
        Settings
        </Link>
      </nav>
      <AutoRefresh />
      <div className="mt-6">{children}</div>
      <LegalLinks />
    </div>
  );
}