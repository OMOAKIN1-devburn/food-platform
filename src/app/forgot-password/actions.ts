"use server";

import { getClientIp, rateLimit } from "@/lib/rate-limit";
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

  const ip = await getClientIp();
  if (!(await rateLimit(`reset-ip:${ip}`, 5, 60 * 60))) {
    return {
      error: "Too many requests. Please wait an hour and try again.",
      email,
    };
  }
  // Same email asked too often: say "sent" but don't send (stops inbox flooding)
  if (!(await rateLimit(`reset-email:${email.toLowerCase()}`, 3, 60 * 60))) {
    return { sent: true, email };
  }

  const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/confirm?next=/reset-password`,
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
