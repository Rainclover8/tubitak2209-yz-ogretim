import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { badRequest, forbidden, readJson, unauthorized } from "@/lib/api";
import { getPretest, LEVEL_LABELS, levelFromScore } from "@/lib/learning";
import { gradeTest, PRETEST, publicQuestions } from "@/lib/tests";

export const dynamic = "force-dynamic";

/** Soruları (cevapsız) veya mevcut sonucu döndürür. */
export async function GET() {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const existing = await getPretest(user.id);
  if (existing) {
    return NextResponse.json({ completed: true, score: existing.score, total: PRETEST.length, level: existing.level });
  }
  return NextResponse.json({ completed: false, questions: publicQuestions(PRETEST) });
}

/** Cevapları puanlar, seviye atar ve kaydeder. */
export async function POST(req: Request) {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  if (await getPretest(user.id)) return forbidden("Ön testi zaten tamamladınız.");

  const body = await readJson<{ answers?: Record<string, number> }>(req);
  const answers = body?.answers;
  if (!answers || typeof answers !== "object") return badRequest("Cevaplar eksik.");
  if (PRETEST.some((q) => typeof answers[q.id] !== "number")) return badRequest("Lütfen tüm soruları yanıtlayın.");

  const result = gradeTest(PRETEST, answers);
  const level = levelFromScore(result.score);

  const { error } = await db()
    .from("pretest_results")
    .insert({ user_id: user.id, score: result.score, level, answers_json: { answers, byTopic: result.byTopic, detail: result.detail } });
  if (error) {
    // 23505 = unique ihlali → aynı anda iki gönderim
    if (error.code === "23505") return forbidden("Ön testi zaten tamamladınız.");
    return NextResponse.json({ error: "Sonuç kaydedilemedi. Lütfen tekrar deneyin." }, { status: 500 });
  }

  return NextResponse.json({
    score: result.score,
    total: result.total,
    level,
    levelLabel: LEVEL_LABELS[level],
    byTopic: result.byTopic,
  });
}
