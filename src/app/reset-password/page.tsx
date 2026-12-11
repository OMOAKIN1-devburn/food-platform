"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { setNewPassword, type ResetState } from "./actions";

const inputClass =
  "mt-1 w-full border border-line bg-white px-3 py-2.5 text-base focus:border-chili";

export default function ResetPasswordPage() {
  const [state, formAction, pending] = useActionState<ResetState, FormData>(
    setNewPassword,
    null,
  );
  const [show, setShow] = useState(false);

  return (
    <main className="mx-auto w-full max-w-md flex-1 px-5 py-10 md:py-16">
      <div className="border border-line bg-white p-6 md:p-8">
        <h1 className="text-3xl">Choose a new password</h1>
        <p className="mt-2 text-base text-muted">
          Use at least 8 characters.
        </p>

        <form action={formAction} className="mt-6 space-y-5">
          <div>
            <label htmlFor="password" className="text-sm font-medium">
              New password
            </label>
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              required
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="confirm" className="text-sm font-medium">
              Confirm new password
            </label>
            <input
              id="confirm"
              name="confirm"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              required
              className={inputClass}
            />
          </div>
          <label className="flex items-center gap-2 text-base">
            <input
              type="checkbox"
              checked={show}
              onChange={() => setShow((s) => !s)}
              className="size-4"
            />
            Show passwords
          </label>

          {state?.error && (
            <p role="alert" className="text-base text-chili">
              {state.error}{" "}
              {state.error.includes("expired") && (
                <Link href="/forgot-password" className="underline">
                  Request a new link
                </Link>
              )}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Saving..." : "Save new password"}
          </Button>
        </form>
      </div>
    </main>
  );
}