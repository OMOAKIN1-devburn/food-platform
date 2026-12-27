"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { signup, type SignupState } from "./actions";
import { Logo } from "@/components/ui/Logo";
import { LegalLinks } from "@/components/legal/LegalPage";

const inputClass =
  "mt-1 w-full border border-line bg-white px-3 py-2.5 text-base focus:border-chili";

export default function SignupPage() {
  const [state, formAction, pending] = useActionState<SignupState, FormData>(
    signup,
    {},
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="mx-auto w-full max-w-md flex-1 px-5 py-10">
      <div className="border border-line bg-white p-6">
        <Logo />
        <h1 className="text-3xl">Create your demo shop</h1>
        <p className="mt-2 text-base text-muted">
          Free to try. You get your own menu and dashboard in a minute.
        </p>

        <form action={formAction} className="mt-8 space-y-5">
          <div>
            <label htmlFor="shopName" className="text-sm font-medium">
              Shop name
            </label>
            <input
              key={state.shopName ?? "start-shop"}
              id="shopName"
              name="shopName"
              required
              minLength={2}
              maxLength={40}
              defaultValue={state.shopName ?? ""}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              key={state.email ?? "start-email"}
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              defaultValue={state.email ?? ""}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium">
              Password <span className="font-normal text-muted">(8 or more characters)</span>
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={8}
                className={`${inputClass} mt-0 pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted"
              >
                {showPassword ? (
                  <EyeOff className="size-5" aria-hidden />
                ) : (
                  <Eye className="size-5" aria-hidden />
                )}
              </button>
            </div>
          </div>

          {state.error && (
            <p role="alert" className="text-base text-chili">
              {state.error}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Creating your shop..." : "Create my shop"}
          </Button>
        </form>

        <p className="mt-6 text-base text-muted">
          Already have an account?{" "}
          <Link href="/login" className="text-chili underline">
            Sign in
          </Link>
        </p>
        <LegalLinks />
      </div>
    </main>
  );
}