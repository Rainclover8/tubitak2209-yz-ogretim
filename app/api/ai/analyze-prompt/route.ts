import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { badRequest, readJson, unauthorized } from "@/lib/api";
import { aiProviderLabel, analyzePrompt, AIUnavailableError } from "@/lib/ai";
import { SCENARIOS } from "@/lib/scenarios";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const HOURLY_LIMIT = 20; // öğrenci başına saatlik analiz sınırı (API maliyetini korur)

/** Öğrencinin promptunu yapay zekâ ile analiz eder ve sonucu kaydeder. */
export async function POST(req: Request) {
  const user = await apiUser("student");
  if (!user) return unauthorized();

  const body = await readJson<{ scenarioIndex?: number; prompt?: string }>(req);
  const promptText = body?.prompt?.trim() ?? "";
  const scenario = SCENARIOS[Number(body?.scenarioIndex)];
  if (!scenario) return badRequest("Geçersiz senaryo.");
  if (promptText.length < 10) return badRequest("Promptun çok kısa. Biraz daha ayrıntı ekle (en az 10 karakter).");
  if (promptText.length > 3000) return badRequest("Promptun çok uzun (en fazla 3000 karakter).");

  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count } = await db()
    .from("prompt_exercises")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("submitted_at", since);
  if ((count ?? 0) >= HOURLY_LIMIT) {
    return NextResponse.json(
      { error: `Bir saatte en fazla ${HOURLY_LIMIT} değerlendirme yapılabilir. Biraz ara verip tekrar dene.` },
      { status: 429 }
    );
  }

  try {
    const analysis = await analyzePrompt(scenario, promptText);
    const { data, error } = await db()
      .from("prompt_exercises")
      .insert({
        user_id: user.id,
        scenario,
        prompt_text: promptText,
        ai_analysis: analysis,
        ai_score: analysis.genel,
        ai_feedback: analysis.geri_bildirim,
      })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return NextResponse.json({ id: data.id, analysis });
  } catch (err) {
    console.error("[analyze-prompt]", aiProviderLabel(), err instanceof Error ? err.message : err);
    const message =
      err instanceof AIUnavailableError
        ? `${err.message} Promptun kaybolmadı, birazdan tekrar deneyebilirsin.`
        : "Yapay zekâ yanıtı işlenemedi. Lütfen tekrar deneyin.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
