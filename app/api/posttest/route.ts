import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { badRequest, forbidden, readJson, unauthorized } from "@/lib/api";
import { allModulesCompleted, getPosttest, getPretest } from "@/lib/learning";
import { gradeTest, POSTTEST, PRETEST, publicQuestions } from "@/lib/tests";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function comparison(pre: number, post: number) {
  const total = POSTTEST.length;
  return {
    pretestScore: pre,
    posttestScore: post,
    total,
    gain: post - pre,
    // Gelişim yüzdesi: toplam puana göre artış (yüzde puan)
    gainPercent: Math.round(((post - pre) / total) * 100),
  };
}

export async function GET() {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const pre = getPretest(user.id);
  const post = getPosttest(user.id);
  if (post) return NextResponse.json({ completed: true, ...comparison(pre?.score ?? 0, post.score) });
  if (!pre) return forbidden("Önce ön testi tamamlamalısınız.");
  if (!allModulesCompleted(user.id)) return forbidden("Son test, tüm modüller tamamlandıktan sonra açılır.");
  return NextResponse.json({ completed: false, questions: publicQuestions(POSTTEST) });
}

export async function POST(req: Request) {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const pre = getPretest(user.id);
  if (!pre) return forbidden("Önce ön testi tamamlamalısınız.");
  if (getPosttest(user.id)) return forbidden("Son testi zaten tamamladınız.");
  if (!allModulesCompleted(user.id)) return forbidden("Son test, tüm modüller tamamlandıktan sonra açılır.");

  const body = await readJson<{ answers?: Record<string, number> }>(req);
  const answers = body?.answers;
  if (!answers || typeof answers !== "object") return badRequest("Cevaplar eksik.");
  if (POSTTEST.some((q) => typeof answers[q.id] !== "number")) return badRequest("Lütfen tüm soruları yanıtlayın.");

  const result = gradeTest(POSTTEST, answers);
  getDb()
    .prepare("INSERT INTO posttest_results (user_id, score, answers_json) VALUES (?, ?, ?)")
    .run(user.id, result.score, JSON.stringify({ answers, byTopic: result.byTopic, detail: result.detail }));

  // Konu bazlı karşılaştırma
  const preTopics = (JSON.parse(pre.answers_json).byTopic ?? {}) as Record<string, { correct: number; total: number }>;
  const topics = Object.keys(result.byTopic).map((t) => ({
    topic: t,
    pre: preTopics[t]?.correct ?? 0,
    post: result.byTopic[t].correct,
    total: result.byTopic[t].total,
  }));

  return NextResponse.json({ completed: true, ...comparison(pre.score, result.score), topics, pretestTotal: PRETEST.length });
}
