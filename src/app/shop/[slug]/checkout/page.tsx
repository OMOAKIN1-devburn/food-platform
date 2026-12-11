"use client";

import { useState, useEffect, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useShop } from "@/components/shop/ShopProvider";
import { calculateTotals, resolveLines } from "@/lib/pricing";
import {
  validateCheckout,
  type CheckoutErrors,
  type CheckoutInput,
} from "@/lib/checkout";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { Button } from "@/components/ui/Button";
import { LinkButton } from "@/components/ui/LinkButton";
import { formatNaira } from "@/lib/format";
import { placeOrder } from "./actions";
import { shopPath } from "@/lib/shop-path";

const initial: CheckoutInput = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  note: "",
  paymentMethod: "online",
};

const inputClass =
  "mt-1 w-full border border-line bg-white px-3 py-2.5 text-base focus:border-chili";

function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1 text-sm text-chili">
          {error}
        </p>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  const { lines, ready, clear } = useCart();
  const { menuItems, vendor } = useShop();
  const [values, setValues] = useState<CheckoutInput>(initial);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [placed, setPlaced] = useState<{
    orderNumber: number;
    totalKobo: number;
    paymentMethod: string;
  } | null>(null);
  
  // Next keeps this page's state when you leave. Reset the "order received"
  // panel when leaving so the form is fresh next time.
  useEffect(() => {
    return () => setPlaced(null);
  }, []);

  const resolved = resolveLines(lines, menuItems);
  const totals = calculateTotals(resolved, vendor.deliveryFeeKobo, vendor.serviceFeeKobo);

  const set =
    (key: "fullName" | "phone" | "email" | "address" | "note") =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value }));

  async function onSubmit(e: FormEvent) {
  e.preventDefault();
  setFormError("");
  const found = validateCheckout(values, vendor.payOnDeliveryEnabled);
  setErrors(found);
  if (Object.keys(found).length > 0) return;

   setSubmitting(true);
    let redirecting = false;
    try {
      const result = await placeOrder(values, lines, vendor.slug);
      if (result.ok) {
        if (result.paymentUrl) {
          redirecting = true;
          window.location.href = result.paymentUrl;
          return;
        }
        clear();
        setPlaced({
          orderNumber: result.orderNumber,
          totalKobo: result.totalKobo,
          paymentMethod: values.paymentMethod,
        });
      } else {
        if (result.errors) setErrors(result.errors);
        setFormError(
          result.message ?? "We could not place your order. Please try again.",
        );
      }
    } catch {
      setFormError("Something went wrong. Check your connection and try again.");
    } finally {
      if (!redirecting) setSubmitting(false);
    }
  }

  if (!ready) {
    return (
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
        <p className="text-muted">Loading checkout…</p>
      </main>
    );
  }

  if (placed) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
      <div role="status" className="flex gap-3 border border-palm bg-white p-5">
        <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-palm" aria-hidden />
        <div>
          <h1 className="text-2xl">Order #{placed.orderNumber} received</h1>
          <p className="mt-2 text-base">Total: {formatNaira(placed.totalKobo)}</p>
          <p className="mt-1 text-base text-muted">
            {placed.paymentMethod === "pay_on_delivery"
              ? "Pay the rider when your food arrives."
              : "Online payment is coming soon. We will contact you to confirm payment."}
          </p>
          <LinkButton href={shopPath(vendor.slug, "/menu")} className="mt-5">
            Back to the menu
          </LinkButton>
        </div>
      </div>
    </main>
  );
}

  if (resolved.length === 0) {
    return (
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
        <h1 className="text-3xl">Nothing to check out yet</h1>
        <p className="mt-2 text-muted">Your cart is empty.</p>
        <LinkButton href={shopPath(vendor.slug, "/menu")} className="mt-6">
          Browse the menu
        </LinkButton>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
      <h1 className="text-3xl">Checkout</h1>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <Field label="Full name" htmlFor="fullName" error={errors.fullName}>
            <input
              id="fullName"
              autoComplete="name"
              value={values.fullName}
              onChange={set("fullName")}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={inputClass}
            />
          </Field>
          <Field label="Phone number" htmlFor="phone" error={errors.phone}>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={set("phone")}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={inputClass}
            />
          </Field>
          <Field label="Email" htmlFor="email" error={errors.email} optional>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={set("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={inputClass}
            />
          </Field>
          <Field label="Delivery address" htmlFor="address" error={errors.address}>
            <textarea
              id="address"
              rows={3}
              autoComplete="street-address"
              value={values.address}
              onChange={set("address")}
              aria-invalid={!!errors.address}
              aria-describedby={errors.address ? "address-error" : undefined}
              className={inputClass}
            />
          </Field>
          <Field label="Delivery instructions" htmlFor="note" error={errors.note} optional>
            <textarea
              id="note"
              rows={2}
              value={values.note}
              onChange={set("note")}
              aria-invalid={!!errors.note}
              aria-describedby={errors.note ? "note-error" : undefined}
              className={inputClass}
            />
          </Field>

          <fieldset>
            <legend className="text-sm font-medium">Payment method</legend>
            <div className="mt-2 space-y-2 text-sm">
              <label className="flex items-start gap-3 border border-line bg-white p-3">
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={values.paymentMethod === "online"}
                  onChange={() => setValues((v) => ({ ...v, paymentMethod: "online" }))}
                  className="mt-1"
                />
                <span>
                  Pay online
                  <span className="block text-muted">
                    Card, bank transfer or USSD through Paystack (test mode: no real money).
                  </span>
                  <span className="mt-2 block bg-sand p-2 text-sm
                  text-muted">Demo card: 4084 0840 8408 4081, any future date (e.g. 12/30), CVV 408. No PIN or OTP needed.
                  </span>
                </span>
              </label>
              {vendor.payOnDeliveryEnabled && (
                <label className="flex items-start gap-3 border border-line bg-white p-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={values.paymentMethod === "pay_on_delivery"}
                    onChange={() =>
                      setValues((v) => ({ ...v, paymentMethod: "pay_on_delivery" }))
                    }
                    className="mt-1"
                  />
                  <span>
                    Pay on delivery
                    <span className="block text-muted">
                      Pay the rider with cash or transfer when your food arrives.
                    </span>
                  </span>
                </label>
              )}
            </div>
            {errors.paymentMethod && (
              <p className="mt-1 text-sm text-chili">{errors.paymentMethod}</p>
            )}
          </fieldset>

          {formError && (
            <p role="alert" className="text-base text-chili">{formError}
            </p>
          )}

          {!vendor.isOpen && (
            <p className="text-sm text-chili">{vendor.name} is closed right now.</p>
          )}
          <Button type="submit" className="w-full" disabled={!vendor.isOpen || submitting}>
            {submitting ? "Placing order..." : "Place order"}
            </Button>
        </form>

        <OrderSummary totals={totals} lines={resolved} />
      </div>
    </main>
  );
}