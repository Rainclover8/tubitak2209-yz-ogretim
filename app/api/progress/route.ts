import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { badRequest, forbidden, notFound, readJson, unauthorized } from "@/lib/api";
import { getModulesForStudent } from "@/lib/learning";
import { answerFeedback } from "@/lib/ai";
import { currentQuestion, getQuestion, toPublicQuestion } from "@/lib/module-question";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Öğrencinin genel ilerleme özeti. */
export async function GET() {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const mods = await getModulesForStudent(user.id);
  const completed = mods.filter((m) => m.status === "completed").length;
  return NextResponse.json({
    completed,
    total: mods.length,
    percent: mods.length ? Math.round((completed / mods.length) * 100) : 0,
  });
}

/** Doğrulama sorusu cevabını değerlendirir, AI geri bildirimi üretir ve ilerlemeyi kaydeder. */
export async function POST(req: Request) {
  const user = await apiUser("student");
  if (!user) return unauthorized();

  const body = await readJson<{ moduleId?: number; questionId?: number; answer?: number }>(req);
  const moduleId = Number(body?.moduleId);
  const questionId = Number(body?.questionId);
  const answer = Number(body?.answer);
  if (!moduleId || !questionId || !Number.isInteger(answer)) return badRequest("Eksik bilgi gönderildi.");

  const mods = await getModulesForStudent(user.id);
  const idx = mods.findIndex((m) => m.id === moduleId);
  if (idx === -1) return notFound("Modül bulunamadı.");
  const mod = mods[idx];
  if (mod.status === "locked") return forbidden("Bu modül henüz kilitli.");

  const q = await getQuestion(questionId, moduleId);
  if (!q) return badRequest("Soru bu modüle ait değil.");

  const options = q.options_json;
  if (answer < 0 || answer >= options.length) return badRequest("Geçersiz şık.");
  const isCorrect = answer === q.correct_answer;

  const feedback = await answerFeedback({
    moduleTitle: mod.title,
    question: q.question_text,
    options,
    given: answer,
    correct: q.correct_answer,
    isCorrect,
    explanation: q.explanation,
  });

  const { error } = await db().rpc("record_module_attempt", {
    p_user: user.id,
    p_module: moduleId,
    p_correct: isCorrect,
    p_feedback: feedback.text,
  });
  if (error) return NextResponse.json({ error: "İlerleme kaydedilemedi. Lütfen tekrar deneyin." }, { status: 500 });

  const next = mods[idx + 1];
  // Yanlışsa bir sonraki denemede farklı bir soru gelir
  const nextQuestion = !isCorrect ? await currentQuestion(user.id, moduleId) : null;

  return NextResponse.json({
    isCorrect,
    feedback: feedback.text,
    feedbackSource: feedback.source,
    explanation: isCorrect || mod.status === "completed" ? q.explanation : null,
    nextModuleId: isCorrect && next ? next.id : null,
    allDone: isCorrect && !next,
    nextQuestion: nextQuestion ? toPublicQuestion(nextQuestion) : null,
  });
}
