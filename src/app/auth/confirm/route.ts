import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// The email link lands here, we swap its code for a login session,
// then send the person to the page where they choose a new password.
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? "/reset-password";
  const safeNext =
    next.startsWith("/") && !next.startsWith("//") ? next : "/reset-password";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${url.origin}${safeNext}`);
  }
  return NextResponse.redirect(`${url.origin}/forgot-password?expired=1`);
}
