import { Suspense } from "react";
import { ShopProvider } from "@/components/shop/ShopProvider";
import { requireShop } from "@/lib/shop";
import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartBar } from "@/components/cart/CartBar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Akin Kitchen | Order food online", template: "%s | Akin Kitchen" },
  description: "Order Nigerian food online for delivery from Akin Kitchen.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const shop = await requireShop();
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <ShopProvider shop={shop}>
          <Header />
          {children}
          <Footer />
          <Suspense fallback={null}>
            <CartBar />
          </Suspense>
        </ShopProvider>
      </body>
    </html>
  );
}