import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  await connection();
  await prisma.rateLimit.count();
  return Response.json({ ok: true });
}
