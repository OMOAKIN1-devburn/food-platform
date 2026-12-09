import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

// Only runs on vendor pages, so customer pages stay fast.
export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
