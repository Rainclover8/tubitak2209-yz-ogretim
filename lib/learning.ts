// Uyarlanabilir öğrenme mantığı: seviye belirleme, modül filtreleme ve kilit durumu.
import { db, must } from "@/lib/supabase/admin";
import type { Level, ModuleRow, PosttestRow, PretestRow, ProgressRow } from "@/lib/types";

export { LEVEL_LABELS } from "./levels";

const LEVEL_RANK: Record<Level, number> = { beginner: 0, intermediate: 1, advanced: 2 };

/** Ön test doğru sayısına göre seviye: 0-5 Başlangıç, 6-10 Orta, 11-15 İleri */
export function levelFromScore(correct: number): Level {
  if (correct >= 11) return "advanced";
  if (correct >= 6) return "intermediate";
  return "beginner";
}

export async function getPretest(userId: string) {
  return must(
    await db().from("pretest_results").select("*").eq("user_id", userId).maybeSingle<PretestRow>(),
    "Ön test okunamadı"
  );
}

export async function getPosttest(userId: string) {
  return must(
    await db().from("posttest_results").select("*").eq("user_id", userId).maybeSingle<PosttestRow>(),
    "Son test okunamadı"
  );
}

export type ModuleWithStatus = ModuleRow & {
  status: "completed" | "available" | "locked";
  attempts: number;
};

let modulesCache: { at: number; rows: ModuleRow[] } | null = null;

/** Modül listesi nadiren değişir; 60 sn önbellekte tutulur. */
export async function getAllModules(): Promise<ModuleRow[]> {
  if (modulesCache && Date.now() - modulesCache.at < 60_000) return modulesCache.rows;
  const rows = must(
    await db().from("modules").select("*").order("order_index").order("id"),
    "Modüller okunamadı"
  ) as ModuleRow[];
  modulesCache = { at: Date.now(), rows };
  return rows;
}

/** Saf hesaplama: seviye + ilerlemeye göre modül durumları. */
export function computeModuleStatuses(
  modules: ModuleRow[],
  level: Level | null,
  progress: Pick<ProgressRow, "module_id" | "is_completed" | "attempts">[]
): ModuleWithStatus[] {
  const lvl: Level = level ?? "beginner";
  const byModule = new Map(progress.map((p) => [p.module_id, p]));
  let previousDone = level !== null; // ön test yapılmadan hiçbir modül açılmaz
  return modules
    .filter((m) => LEVEL_RANK[m.level] <= LEVEL_RANK[lvl])
    .map((m) => {
      const p = byModule.get(m.id);
      const done = !!p?.is_completed;
      const status: ModuleWithStatus["status"] = done ? "completed" : previousDone ? "available" : "locked";
      previousDone = done;
      return { ...m, status, attempts: p?.attempts ?? 0 };
    });
}

/**
 * Öğrencinin seviyesine uygun modülleri döndürür.
 * Kural: öğrenci kendi seviyesi ve altındaki modülleri görür (kümülatif).
 * Modüller sırayla açılır — bir önceki tamamlanmadan sonraki kilitlidir.
 */
export async function getModulesForStudent(userId: string): Promise<ModuleWithStatus[]> {
  const [modules, pretest, progress] = await Promise.all([
    getAllModules(),
    getPretest(userId),
    db().from("student_progress").select("module_id, is_completed, attempts").eq("user_id", userId),
  ]);
  return computeModuleStatuses(modules, pretest?.level ?? null, must(progress, "İlerleme okunamadı") ?? []);
}

export async function allModulesCompleted(userId: string) {
  const mods = await getModulesForStudent(userId);
  return mods.length > 0 && mods.every((m) => m.status === "completed");
}
