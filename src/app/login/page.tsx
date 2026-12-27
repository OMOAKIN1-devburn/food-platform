"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { login, type LoginState } from "./actions";
import Link from "next/link";
import hero from "../../../public/images/hero.jpg";
import { LegalLinks } from "@/components/legal/LegalPage";

const inputClass =
  "w-full border border-line bg-white px-3 py-2.5 text-base focus:border-chili";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    {},
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 md:py-14">
      <div className="grid overflow-hidden border border-line bg-white shadow-sm md:grid-cols-2">
        <div className="relative min-h-52 md:min-h-[460px]">
          <Image
            src={hero}
            placeholder="blur"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover saturate-[1.12]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent"
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
            <p className="font-display text-3xl leading-tight [text-shadow:0_2px_10px_rgb(0_0_0/0.5)]">
              Welcome back
            </p>
            <p className="mt-2 text-base [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">
              Manage your menu and orders in one place.
            </p>
          </div>
        </div>

        <div className="p-6 md:p-10">
          <h1 className="text-3xl">Vendor login</h1>
          <p className="mt-2 text-base text-muted">
            Sign in to see and manage your orders.
          </p>

          <form action={formAction} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                key={state.email ?? "start"}
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                defaultValue={state.email ?? ""}
                required
                className={`${inputClass} mt-1`}
              />
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <div className="relative mt-1">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff className="size-5" aria-hidden />
                  ) : (
                    <Eye className="size-5" aria-hidden />
                  )}
                </button>
              </div>
            </div>

             <p className="text-right text-base">
          <Link href="/forgot-password" className="text-chili underline">
            Forgot password?
          </Link>
        </p>

            {state.error && (
              <p role="alert" className="text-base text-chili">
                {state.error}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={pending}>
              {pending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
          <LegalLinks />
        </div>
      </div>
    </main>
  );
}
