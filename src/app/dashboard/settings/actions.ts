"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireVendor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type SettingsState = { ok: boolean; message: string } | null;

function text(form: FormData, key: string, max: number) {
  return String(form.get(key) ?? "")
    .trim()
    .slice(0, max);
}

function nairaToKobo(form: FormData, key: string) {
  const n = Number(String(form.get(key) ?? "0").replace(/,/g, ""));
  if (!Number.isFinite(n) || n < 0 || n > 100000) return null;
  return Math.round(n * 100);
}

export async function saveSettings(
  _prev: SettingsState,
  form: FormData,
): Promise<SettingsState> {
  const { vendor } = await requireVendor();

  const name = text(form, "name", 60);
  const headline = text(form, "headline", 80);
  const subheadline = text(form, "subheadline", 160);
  const phone = text(form, "phone", 20);
  const whatsapp = text(form, "whatsapp", 20).replace(/\D/g, "");
  const address = text(form, "address", 160);
  const hours = text(form, "hours", 80);
  const deliveryFeeKobo = nairaToKobo(form, "deliveryFee");
  const serviceFeeKobo = nairaToKobo(form, "serviceFee");

  if (name.length < 2)
    return { ok: false, message: "Kitchen name is too short." };
  if (!headline || !subheadline || !address || !hours) {
    return { ok: false, message: "Please fill in every text field." };
  }
  if (phone.length < 7)
    return { ok: false, message: "Enter a valid phone number." };
  if (whatsapp.length < 10 || whatsapp.length > 15) {
    return {
      ok: false,
      message: "WhatsApp needs the country code, for example 2348012345678.",
    };
  }
  if (deliveryFeeKobo === null || serviceFeeKobo === null) {
    return { ok: false, message: "Fees must be between 0 and 100,000 naira." };
  }

  try {
    await prisma.vendor.update({
      where: { id: vendor.id },
      data: {
        name,
        headline,
        subheadline,
        phone,
        whatsapp,
        address,
        hours,
        deliveryFeeKobo,
        serviceFeeKobo,
        isOpen: form.get("isOpen") === "on",
        payOnDeliveryEnabled: form.get("payOnDeliveryEnabled") === "on",
      },
    });
  } catch (error) {
    console.error("saveSettings failed", error);
    return { ok: false, message: "Could not save. Please try again." };
  }

  updateTag(`shop:${vendor.slug}`);
  revalidatePath("/dashboard", "layout");
  return { ok: true, message: "Saved. Your shop is updated." };
}
