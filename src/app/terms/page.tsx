import { LegalPage } from "@/components/legal/LegalPage";

export default function Page() {
  return (
    <LegalPage title="Terms of use" sections={[
      ["Demo service", "KitchenLink is for testing. Payments run in Paystack test mode, so no real money is taken and no food delivery is promised."],
      ["Restaurants", "Each restaurant is responsible for its menu, prices, photos, food and delivery."],
      ["Fair use", "Do not misuse the site, upload unlawful content or enter another person's details without permission."],
      ["Changes", "The demo may change, pause or delete test data at any time."],
    ]} />
  );
}
