import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { getDb, type PromptExerciseRow } from "@/lib/db";
import { unauthorized } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Giriş yapan öğrencinin kendi prompt alıştırma geçmişi. */
export async function GET() {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const rows = getDb()
    .prepare("SELECT * FROM prompt_exercises WHERE user_id = ? ORDER BY submitted_at DESC, id DESC LIMIT 50")
    .all(user.id) as PromptExerciseRow[];
  return NextResponse.json({
    items: rows.map((r) => ({ ...r, ai_analysis: r.ai_analysis ? JSON.parse(r.ai_analysis) : null })),
  });
}
