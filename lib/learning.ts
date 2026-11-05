// Uyarlanabilir öğrenme mantığı: seviye belirleme, modül filtreleme ve kilit durumu.
import { getDb, type Level, type ModuleRow, type PretestRow, type PosttestRow, type ProgressRow } from "./db";

export { LEVEL_LABELS } from "./levels";

const LEVEL_RANK: Record<Level, number> = { beginner: 0, intermediate: 1, advanced: 2 };

/** Ön test doğru sayısına göre seviye: 0-5 Başlangıç, 6-10 Orta, 11-15 İleri */
export function levelFromScore(correct: number): Level {
  if (correct >= 11) return "advanced";
  if (correct >= 6) return "intermediate";
  return "beginner";
}

export function getPretest(userId: number) {
  return getDb().prepare("SELECT * FROM pretest_results WHERE user_id = ?").get(userId) as PretestRow | undefined;
}

export function getPosttest(userId: number) {
  return getDb().prepare("SELECT * FROM posttest_results WHERE user_id = ?").get(userId) as PosttestRow | undefined;
}

export type ModuleWithStatus = ModuleRow & {
  status: "completed" | "available" | "locked";
  attempts: number;
};

/**
 * Öğrencinin seviyesine uygun modülleri döndürür.
 * Kural: öğrenci kendi seviyesi ve altındaki modülleri görür (kümülatif).
 * Modüller sırayla açılır — bir önceki tamamlanmadan sonraki kilitlidir.
 */
export function getModulesForStudent(userId: number): ModuleWithStatus[] {
  const db = getDb();
  const pretest = getPretest(userId);
  const level: Level = pretest?.level ?? "beginner";

  const modules = (db.prepare("SELECT * FROM modules ORDER BY order_index, id").all() as ModuleRow[]).filter(
    (m) => LEVEL_RANK[m.level] <= LEVEL_RANK[level]
  );
  const progress = db.prepare("SELECT * FROM student_progress WHERE user_id = ?").all(userId) as ProgressRow[];
  const byModule = new Map(progress.map((p) => [p.module_id, p]));

  let previousDone = !!pretest; // ön test yapılmadan hiçbir modül açılmaz
  return modules.map((m) => {
    const p = byModule.get(m.id);
    const done = !!p?.is_completed;
    const status: ModuleWithStatus["status"] = done ? "completed" : previousDone ? "available" : "locked";
    previousDone = done;
    return { ...m, status, attempts: p?.attempts ?? 0 };
  });
}

export function allModulesCompleted(userId: number) {
  const mods = getModulesForStudent(userId);
  return mods.length > 0 && mods.every((m) => m.status === "completed");
}
