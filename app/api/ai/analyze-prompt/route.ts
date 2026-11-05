import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { badRequest, readJson, unauthorized } from "@/lib/api";
import { analyzePrompt, OllamaUnavailableError } from "@/lib/ai";
import { SCENARIOS } from "@/lib/scenarios";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 180;

/**
 * Öğrencinin promptunu LOKAL Ollama ile analiz eder ve sonucu kaydeder.
 * Veri yalnızca localhost:11434'e gönderilir; hiçbir üçüncü tarafa iletilmez.
 */
export async function POST(req: Request) {
  const user = await apiUser("student");
  if (!user) return unauthorized();

  const body = await readJson<{ scenarioIndex?: number; prompt?: string }>(req);
  const promptText = body?.prompt?.trim() ?? "";
  const scenario = SCENARIOS[Number(body?.scenarioIndex)];
  if (!scenario) return badRequest("Geçersiz senaryo.");
  if (promptText.length < 10) return badRequest("Promptun çok kısa. Biraz daha ayrıntı ekle (en az 10 karakter).");
  if (promptText.length > 3000) return badRequest("Promptun çok uzun (en fazla 3000 karakter).");

  try {
    const analysis = await analyzePrompt(scenario, promptText);
    const res = getDb()
      .prepare(
        "INSERT INTO prompt_exercises (user_id, scenario, prompt_text, ai_analysis, ai_score, ai_feedback) VALUES (?, ?, ?, ?, ?, ?)"
      )
      .run(user.id, scenario, promptText, JSON.stringify(analysis), analysis.genel, analysis.geri_bildirim);
    return NextResponse.json({ id: Number(res.lastInsertRowid), analysis });
  } catch (err) {
    const message =
      err instanceof OllamaUnavailableError
        ? `${err.message} Lütfen öğretmenine haber ver; promptun kaybolmadı, birazdan tekrar deneyebilirsin.`
        : "Yapay zekâ yanıtı işlenemedi. Lütfen tekrar deneyin.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
