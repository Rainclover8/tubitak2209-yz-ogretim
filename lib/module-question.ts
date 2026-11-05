import { getDb, type QuestionRow } from "./db";

/**
 * Öğrencinin bu modüldeki deneme sayısına göre sıradaki doğrulama sorusunu seçer.
 * Her yanlış denemede farklı bir soru gelir (ezberi önlemek için döngüsel).
 */
export function currentQuestion(userId: number, moduleId: number) {
  const db = getDb();
  const qs = db.prepare("SELECT * FROM questions WHERE module_id = ? ORDER BY id").all(moduleId) as QuestionRow[];
  if (qs.length === 0) return null;
  const p = db
    .prepare("SELECT attempts FROM student_progress WHERE user_id = ? AND module_id = ?")
    .get(userId, moduleId) as { attempts: number } | undefined;
  return qs[(p?.attempts ?? 0) % qs.length];
}

export function toPublicQuestion(q: QuestionRow) {
  return { id: q.id, question_text: q.question_text, options: JSON.parse(q.options_json) as string[] };
}
