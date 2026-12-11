"use client";

import { useActionState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { saveSettings, type SettingsState } from "./actions";

export type SettingsInitial = {
  name: string;
  headline: string;
  subheadline: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  deliveryFee: number;
  serviceFee: number;
  isOpen: boolean;
  payOnDeliveryEnabled: boolean;
};

const inputClass =
  "mt-1 w-full border border-line bg-white px-3 py-2.5 text-base focus:border-chili focus:outline-none";

function Field({
  label,
  name,
  defaultValue,
  type = "text",
  hint,
}: {
  label: string;
  name: string;
  defaultValue: string | number;
  type?: "text" | "number";
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        min={type === "number" ? 0 : undefined}
        defaultValue={defaultValue}
        className={inputClass}
      />
      {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}

export function SettingsForm({ initial }: { initial: SettingsInitial }) {
  const [state, formAction, pending] = useActionState<SettingsState, FormData>(
    saveSettings,
    null,
  );

  return (
    <form
      key={JSON.stringify(initial)}
      action={formAction}
      className="mt-6 max-w-2xl space-y-5"
    >
      <Field label="Kitchen name" name="name" defaultValue={initial.name} />
      <Field label="Headline" name="headline" defaultValue={initial.headline} />
      <Field
        label="Sub-headline"
        name="subheadline"
        defaultValue={initial.subheadline}
      />
      <Field label="Phone number" name="phone" defaultValue={initial.phone} />
      <Field
        label="WhatsApp number"
        name="whatsapp"
        defaultValue={initial.whatsapp}
        hint="Digits only, with country code, for example 2348012345678."
      />
      <Field label="Address" name="address" defaultValue={initial.address} />
      <Field
        label="Opening hours"
        name="hours"
        defaultValue={initial.hours}
        hint="For example: 9:00 am to 9:00 pm, daily"
      />
      <Field
        label="Delivery fee (naira)"
        name="deliveryFee"
        type="number"
        defaultValue={initial.deliveryFee}
      />
      <Field
        label="Service fee (naira)"
        name="serviceFee"
        type="number"
        defaultValue={initial.serviceFee}
      />

      <label className="flex items-center gap-3 text-base">
        <input
          type="checkbox"
          name="isOpen"
          defaultChecked={initial.isOpen}
          className="size-5"
        />
        Shop is open for orders
      </label>
      <label className="flex items-center gap-3 text-base">
        <input
          type="checkbox"
          name="payOnDeliveryEnabled"
          defaultChecked={initial.payOnDeliveryEnabled}
          className="size-5"
        />
        Allow pay on delivery
      </label>

      {state && (
        <p
          role="status"
          className={`text-base ${state.ok ? "text-palm" : "text-chili"}`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className={buttonClass("primary", "")}
      >
        {pending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}