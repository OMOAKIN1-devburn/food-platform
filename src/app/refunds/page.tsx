import { LegalPage } from "@/components/legal/LegalPage";

export default function Page() {
  return (
    <LegalPage title="Refund policy" sections={[
      ["During the demo", "Payments are tests. No real money is charged, so there is nothing to refund."],
      ["Real orders in future", "Contact the restaurant first about wrong, missing or undelivered food. For a fault with the website, contact the owner below."],
    ]} />
  );
}
