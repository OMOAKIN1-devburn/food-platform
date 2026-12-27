import { Suspense } from "react";
import { BackToTop } from "@/components/ui/BackToTop";
import { KeepPage } from "@/components/ui/KeepPage";
import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "Food Platform Demo", template: "%s | Food Platform" },
  description:
    "Try the food ordering platform. Set up your own demo kitchen in a minute.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Suspense fallback={null}>{children}</Suspense>
        <BackToTop />
        <Suspense fallback={null}><KeepPage /></Suspense>
      </body>
    </html>
  );
}
