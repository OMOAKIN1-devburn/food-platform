import { Suspense } from "react";
import { requireVendor } from "@/lib/auth";
import { SettingsForm } from "./SettingsForm";

export const metadata = { title: "Settings" };

async function Settings() {
  const { vendor } = await requireVendor();
  return (
    <SettingsForm
      initial={{
        name: vendor.name,
        headline: vendor.headline,
        subheadline: vendor.subheadline,
        phone: vendor.phone,
        whatsapp: vendor.whatsapp,
        address: vendor.address,
        hours: vendor.hours,
        deliveryFee: Math.round(vendor.deliveryFeeKobo / 100),
        serviceFee: Math.round(vendor.serviceFeeKobo / 100),
        isOpen: vendor.isOpen,
        payOnDeliveryEnabled: vendor.payOnDeliveryEnabled,
      }}
    />
  );
}

export default function SettingsPage() {
  return (
    <>
      <h2 className="text-2xl">Kitchen settings</h2>
      <p className="mt-2 text-base text-muted">
        Changes show on your shop straight away. Your shop link stays the same.
      </p>
      <Suspense fallback={<p className="mt-4 text-base text-muted">Loading...</p>}>
        <Settings />
      </Suspense>
    </>
  );
}