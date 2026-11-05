import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { getDb, type QuestionRow } from "@/lib/db";
import { badRequest, forbidden, notFound, readJson, unauthorized } from "@/lib/api";
import { getModulesForStudent } from "@/lib/learning";
import { answerFeedback } from "@/lib/ai";
import { currentQuestion, toPublicQuestion } from "@/lib/module-question";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Öğrencinin genel ilerleme özeti. */
export async function GET() {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const mods = getModulesForStudent(user.id);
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

  const mods = getModulesForStudent(user.id);
  const idx = mods.findIndex((m) => m.id === moduleId);
  if (idx === -1) return notFound("Modül bulunamadı.");
  const mod = mods[idx];
  if (mod.status === "locked") return forbidden("Bu modül henüz kilitli.");

  const db = getDb();
  const q = db.prepare("SELECT * FROM questions WHERE id = ? AND module_id = ?").get(questionId, moduleId) as
    | QuestionRow
    | undefined;
  if (!q) return badRequest("Soru bu modüle ait değil.");

  const options = JSON.parse(q.options_json) as string[];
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

  const alreadyCompleted = mod.status === "completed";
  db.prepare(
    `INSERT INTO student_progress (user_id, module_id, is_completed, attempts, last_answer_correct, ai_feedback, completed_at)
     VALUES (@user_id, @module_id, @done, 1, @correct, @feedback, CASE WHEN @done = 1 THEN datetime('now','localtime') END)
     ON CONFLICT (user_id, module_id) DO UPDATE SET
       attempts = attempts + 1,
       last_answer_correct = @correct,
       ai_feedback = @feedback,
       is_completed = MAX(is_completed, @done),
       completed_at = COALESCE(completed_at, CASE WHEN @done = 1 THEN datetime('now','localtime') END)`
  ).run({
    user_id: user.id,
    module_id: moduleId,
    done: isCorrect ? 1 : 0,
    correct: isCorrect ? 1 : 0,
    feedback: feedback.text,
  });

  const next = mods[idx + 1];
  // Yanlışsa bir sonraki denemede farklı bir soru gelir
  const nextQuestion = !isCorrect ? currentQuestion(user.id, moduleId) : null;

  return NextResponse.json({
    isCorrect,
    feedback: feedback.text,
    feedbackSource: feedback.source,
    explanation: isCorrect || alreadyCompleted ? q.explanation : null,
    nextModuleId: isCorrect && next ? next.id : null,
    allDone: isCorrect && !next,
    nextQuestion: nextQuestion ? toPublicQuestion(nextQuestion) : null,
  });
}
