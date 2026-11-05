// Öğretmen paneli ve CSV dışa aktarımı için ortak istatistikler
import { getDb, type Level } from "./db";
import { getModulesForStudent } from "./learning";
import { POSTTEST, PRETEST } from "./tests";

export type StudentStat = {
  id: number;
  name: string;
  email: string;
  level: Level | null;
  pretestScore: number | null;
  posttestScore: number | null;
  completedModules: number;
  totalModules: number;
  totalAttempts: number;
  promptCount: number;
  avgPromptScore: number | null;
};

export function getStudentStats(): StudentStat[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT u.id, u.name, u.email,
              pr.score AS pretestScore, pr.level AS level,
              po.score AS posttestScore,
              (SELECT COALESCE(SUM(attempts),0) FROM student_progress sp WHERE sp.user_id = u.id) AS totalAttempts,
              (SELECT COUNT(*) FROM prompt_exercises pe WHERE pe.user_id = u.id) AS promptCount,
              (SELECT ROUND(AVG(ai_score),1) FROM prompt_exercises pe WHERE pe.user_id = u.id) AS avgPromptScore
         FROM users u
         LEFT JOIN pretest_results pr ON pr.user_id = u.id
         LEFT JOIN posttest_results po ON po.user_id = u.id
        WHERE u.role = 'student'
        ORDER BY u.name COLLATE NOCASE`
    )
    .all() as Omit<StudentStat, "completedModules" | "totalModules">[];

  return rows.map((r) => {
    const mods = getModulesForStudent(r.id);
    return {
      ...r,
      completedModules: mods.filter((m) => m.status === "completed").length,
      totalModules: mods.length,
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
