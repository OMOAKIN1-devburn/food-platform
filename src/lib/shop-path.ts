// Every shop lives under /shop/<slug>, Akin Kitchen included.
export function shopPath(slug: string, path: string = "") {
  return `/shop/${slug}${path}`;
}
