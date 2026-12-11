"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { requestReset, type ForgotState } from "./actions";

const inputClass =
  "mt-1 w-full border border-line bg-white px-3 py-2.5 text-base focus:border-chili";

export function ForgotForm({ expired }: { expired: boolean }) {
  const [state, formAction, pending] = useActionState<ForgotState, FormData>(
    requestReset,
    null,
  );

  return (
    <div className="border border-line bg-white p-6 md:p-8">
      <h1 className="text-3xl">Forgot password</h1>

      {state?.sent ? (
        <p role="status" className="mt-4 text-base">
          If an account exists for {state.email}, a reset link is on its way.
          Open it on this same device. Check your spam folder too.
        </p>
      ) : (
        <>
          <p className="mt-2 text-base text-muted">
            Enter your email and we will send you a link to choose a new
            password.
          </p>
          {expired && (
            <p role="alert" className="mt-4 text-base text-chili">
              That link has expired or was opened on another device. Please
              request a new one.
            </p>
          )}
          <form action={formAction} className="mt-6 space-y-5">
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={state?.email ?? ""}
                className={inputClass}
              />
            </div>
            {state?.error && (
              <p role="alert" className="text-base text-chili">
                {state.error}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={pending}>
              {pending ? "Sending..." : "Send reset link"}
            </Button>
          </form>
        </>
      )}

      <p className="mt-6 text-base">
        <Link href="/login" className="text-chili underline">
          Back to login
        </Link>
      </p>
    </div>
  );
}
