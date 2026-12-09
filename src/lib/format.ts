const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

// All money is stored as whole kobo. 250000 kobo = ₦2,500.
export function formatNaira(kobo: number): string {
  return naira.format(kobo / 100);
}
