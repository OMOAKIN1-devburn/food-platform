import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.SITE_URL ?? "http://localhost:3000";
  return [
    { url: `${site}/signup` },
    { url: `${site}/shop/akin-kitchen` },
    { url: `${site}/shop/akin-kitchen/menu` },
  ];
}
