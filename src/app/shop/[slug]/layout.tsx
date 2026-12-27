import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopProvider } from "@/components/shop/ShopProvider";
import { OwnerBar } from "@/components/shop/OwnerBar";
import { requireShop } from "@/lib/shop";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartBar } from "@/components/cart/CartBar";
import { LegalLinks } from "@/components/legal/LegalPage";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { vendor } = await requireShop(slug);
  return {
    alternates: { canonical: `/shop/${slug}` },
    robots: slug === "akin-kitchen" ? undefined : { index: false },
    metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
    openGraph: {
      type: "website",
      images: vendor.heroImage ? [vendor.heroImage] : [],
    },
    title: {
      default: `${vendor.name} | Order food online`,
      template: `%s | ${vendor.name}`,
    },
    description: `Order Nigerian food online for delivery from ${vendor.name}.`,
  };
}

export default async function ShopLayout({
  children,
  params,
}: Params & { children: React.ReactNode }) {
  const { slug } = await params;
  const shop = await requireShop(slug);
  return (
    <ShopProvider shop={shop}>
      <Suspense fallback={null}>
        <OwnerBar slug={slug} />
      </Suspense>
      <Header />
      {children}
      <Footer slug={slug} />
      <LegalLinks />
      <Suspense fallback={null}>
        <CartBar />
      </Suspense>
    </ShopProvider>
  );
}
