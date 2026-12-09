import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getSession } from "@/lib/auth";
import { logout } from "../login/actions";
import { AutoRefresh } from "./AutoRefresh";

async function DashboardHeader() {
  const { vendor, email } = await getSession();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
      <div>
        <p className="text-sm text-muted">Vendor dashboard</p>
        <p className="font-display text-xl">{vendor?.name ?? "No shop linked"}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted">{email}</span>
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
      <Suspense fallback={<p className="text-base text-muted">Loading...</p>}>
        <DashboardHeader />
      </Suspense>
      <nav className="mt-4 flex gap-5 text-base font-medium">
        <Link href="/dashboard" className="hover:text-chili">
          Overview
        </Link>
        <Link href="/dashboard/orders" className="hover:text-chili">
          Orders
        </Link>
        <Link href="/dashboard/menu" className="hover:text-chili">
          Menu
        </Link>
      </nav>
      <AutoRefresh />
      <div className="mt-6">{children}</div>
    </div>
  );
}