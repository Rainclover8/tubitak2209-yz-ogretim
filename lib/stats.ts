// Öğretmen paneli ve CSV dışa aktarımı için ortak istatistikler
import { db, must } from "@/lib/supabase/admin";
import { computeModuleStatuses, getAllModules } from "@/lib/learning";
import { POSTTEST, PRETEST } from "@/lib/tests";
import type { Level, Profile } from "@/lib/types";

export type StudentStat = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  level: Level | null;
  pretestScore: number | null;
  posttestScore: number | null;
  completedModules: number;
  totalModules: number;
  totalAttempts: number;
  promptCount: number;
  avgPromptScore: number | null;
};

/** Tüm öğrencilerin istatistikleri — 4 sorguda toplu çekilir (öğrenci başına sorgu yok). */
export async function getStudentStats(): Promise<StudentStat[]> {
  const client = db();
  const [students, pre, post, progress, prompts, modules] = await Promise.all([
    client.from("profiles").select("*").eq("role", "student").order("full_name"),
    client.from("pretest_results").select("user_id, score, level"),
    client.from("posttest_results").select("user_id, score"),
    client.from("student_progress").select("user_id, module_id, is_completed, attempts"),
    client.from("prompt_exercises").select("user_id, ai_score"),
    getAllModules(),
  ]);

  const preBy = new Map((must(pre, "Ön testler") ?? []).map((r: { user_id: string; score: number; level: Level }) => [r.user_id, r]));
  const postBy = new Map((must(post, "Son testler") ?? []).map((r: { user_id: string; score: number }) => [r.user_id, r]));
  const progBy = new Map<string, { module_id: number; is_completed: boolean; attempts: number }[]>();
  for (const p of must(progress, "İlerleme") ?? []) {
    const list = progBy.get(p.user_id) ?? [];
    list.push(p);
    progBy.set(p.user_id, list);
  }
  const promptBy = new Map<string, number[]>();
  for (const p of must(prompts, "Promptlar") ?? []) {
    const list = promptBy.get(p.user_id) ?? [];
    if (p.ai_score != null) list.push(p.ai_score);
    else list.push(NaN);
    promptBy.set(p.user_id, list);
  }

  return ((must(students, "Öğrenciler") ?? []) as Profile[]).map((s) => {
    const prog = progBy.get(s.id) ?? [];
    const mods = computeModuleStatuses(modules, preBy.get(s.id)?.level ?? null, prog);
    const scores = (promptBy.get(s.id) ?? []).filter((x) => !Number.isNaN(x));
    return {
      id: s.id,
      name: s.full_name,
      email: s.email,
      createdAt: s.created_at,
      level: preBy.get(s.id)?.level ?? null,
      pretestScore: preBy.get(s.id)?.score ?? null,
      posttestScore: postBy.get(s.id)?.score ?? null,
      completedModules: mods.filter((m) => m.status === "completed").length,
      totalModules: mods.length,
      totalAttempts: prog.reduce((a, p) => a + p.attempts, 0),
      promptCount: promptBy.get(s.id)?.length ?? 0,
      avgPromptScore: scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : null,
    };
  });
}

const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

export function getSummary(stats: StudentStat[]) {
  const pre = stats.map((s) => s.pretestScore).filter((x): x is number => x != null);
  const post = stats.map((s) => s.posttestScore).filter((x): x is number => x != null);
  // Gelişim yalnızca her iki testi de tamamlayan öğrenciler üzerinden hesaplanır (eşleştirilmiş örneklem)
  const paired = stats.filter((s) => s.pretestScore != null && s.posttestScore != null);
  const pairedPre = avg(paired.map((s) => s.pretestScore!));
  const pairedPost = avg(paired.map((s) => s.posttestScore!));
  const improvement =
    pairedPre != null && pairedPost != null && pairedPre > 0 ? ((pairedPost - pairedPre) / pairedPre) * 100 : null;

  return {
    studentCount: stats.length,
    pretestCount: pre.length,
    posttestCount: post.length,
    pairedCount: paired.length,
    avgPretest: avg(pre),
    avgPosttest: avg(post),
    pairedAvgPre: pairedPre,
    pairedAvgPost: pairedPost,
    improvementPercent: improvement,
    maxScore: PRETEST.length,
    postMaxScore: POSTTEST.length,
  };
}
