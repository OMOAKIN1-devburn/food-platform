import type { PaymentMethod } from "./types";

export type CheckoutInput = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  note: string;
  paymentMethod: PaymentMethod;
};

export type CheckoutErrors = Partial<Record<keyof CheckoutInput, string>>;

// Nigerian mobile numbers: 08031234567, +2348031234567 or 2348031234567.
const PHONE = /^(?:\+234|234|0)[789][01]\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCheckout(
  input: CheckoutInput,
  payOnDeliveryEnabled: boolean,
): CheckoutErrors {
  const errors: CheckoutErrors = {};
  const name = input.fullName.trim();
  const phone = input.phone.replace(/[\s-]/g, "");
  const email = input.email.trim();
  const address = input.address.trim();

  if (name.length < 2 || name.length > 80) {
    errors.fullName = "Enter your full name (2 to 80 characters).";
  }
  if (!PHONE.test(phone)) {
    errors.phone = "Enter a valid Nigerian phone number, e.g. 08031234567.";
  }
  if (email && (email.length > 254 || !EMAIL.test(email))) {
    errors.email = "Enter a valid email address or leave it empty.";
  }
  if (address.length < 10 || address.length > 250) {
    errors.address = "Enter your full delivery address (10 to 250 characters).";
  }
  if (input.note.length > 300) {
    errors.note = "Keep delivery instructions under 300 characters.";
  }
  if (
    input.paymentMethod !== "online" &&
    !(input.paymentMethod === "pay_on_delivery" && payOnDeliveryEnabled)
  ) {
    errors.paymentMethod = "Choose an available payment method.";
  }
  return errors;
}
