"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export type ForgotState = {
  sent?: boolean;
  error?: string;
  email?: string;
} | null;

export async function requestReset(
  _prev: ForgotState,
  formData: FormData,
): Promise<ForgotState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email || !email.includes("@")) {
    return { error: "Enter your email address.", email };
  }

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto =
    h.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${proto}://${host}/auth/confirm?next=/reset-password`,
  });

  if (error) {
    console.error("resetPasswordForEmail failed", error.message);
    if (error.status === 429) {
      return {
        error: "Too many requests. Please wait a few minutes and try again.",
        email,
      };
    }
  }

  // Same answer whether or not the email has an account.
  return { sent: true, email };
}
