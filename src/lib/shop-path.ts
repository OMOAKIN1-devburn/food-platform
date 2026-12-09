// Akin Kitchen lives at the main address. Every other shop lives under /shop/<slug>.
const MAIN_SHOP = "akin-kitchen";

export function shopPath(slug: string, path: string = "") {
  if (slug === MAIN_SHOP) return path || "/";
  return `/shop/${slug}${path}`;
}
