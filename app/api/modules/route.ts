import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { unauthorized } from "@/lib/api";
import { getModulesForStudent } from "@/lib/learning";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Öğrencinin seviyesine göre filtrelenmiş modül listesi (kilit durumuyla). */
export async function GET() {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const modules = getModulesForStudent(user.id).map(({ content_text: _c, ...m }) => m);
  return NextResponse.json({ modules });
}
