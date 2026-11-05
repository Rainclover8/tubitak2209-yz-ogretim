import { db, must } from "@/lib/supabase/admin";
import type { QuestionRow } from "@/lib/types";

/**
 * Öğrencinin bu modüldeki deneme sayısına göre sıradaki doğrulama sorusunu seçer.
 * Her yanlış denemede farklı bir soru gelir (ezberi önlemek için döngüsel).
 */
export async function currentQuestion(userId: string, moduleId: number): Promise<QuestionRow | null> {
  const [qs, p] = await Promise.all([
    db().from("questions").select("*").eq("module_id", moduleId).order("id"),
    db().from("student_progress").select("attempts").eq("user_id", userId).eq("module_id", moduleId).maybeSingle<{ attempts: number }>(),
  ]);
  const questions = (must(qs, "Sorular okunamadı") ?? []) as QuestionRow[];
  if (questions.length === 0) return null;
  return questions[(must(p, "İlerleme okunamadı")?.attempts ?? 0) % questions.length];
}

export async function getQuestion(id: number, moduleId: number) {
  return must(
    await db().from("questions").select("*").eq("id", id).eq("module_id", moduleId).maybeSingle<QuestionRow>(),
    "Soru okunamadı"
  );
}

/** İstemciye gönderilecek sürüm — doğru cevap ve açıklama çıkarılır. */
export function toPublicQuestion(q: QuestionRow) {
  return { id: q.id, question_text: q.question_text, options: q.options_json };
}
