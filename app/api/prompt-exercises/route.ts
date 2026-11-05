import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { db, must } from "@/lib/supabase/admin";
import { unauthorized } from "@/lib/api";

export const dynamic = "force-dynamic";

/** Giriş yapan öğrencinin kendi prompt alıştırma geçmişi. */
export async function GET() {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const items = must(
    await db().from("prompt_exercises").select("*").eq("user_id", user.id).order("submitted_at", { ascending: false }).limit(50),
    "Geçmiş okunamadı"
  );
  return NextResponse.json({ items });
}
