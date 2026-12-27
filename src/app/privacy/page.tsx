import { LegalPage } from "@/components/legal/LegalPage";

export default function Page() {
  return (
    <LegalPage title="Privacy policy" sections={[
      ["Who we are", "KitchenLink is a demo food ordering platform run by its owner in Lagos, Nigeria."],
      ["What we collect", "Customers: name, phone, address, order details, and email and notes if given. Restaurant owners: shop name, email and password (handled by our login provider). We also use your IP address to limit abuse."],
      ["Why", "To take and deliver orders, send order emails, run accounts and protect the site. We rely on your request for the service and our interest in keeping it secure."],
      ["Who sees it", "The restaurant you order from, and the services that run the site: Supabase, Netlify, Paystack and Gmail. Some of them store data outside Nigeria. We do not sell your data."],
      ["Storage", "Your browser keeps your cart and login session. We keep data while the demo runs or until you ask us to delete it."],
      ["Your rights", "You may ask to see, correct or delete your data, or object to its use. You can also complain to the Nigeria Data Protection Commission."],
    ]} />
  );
}