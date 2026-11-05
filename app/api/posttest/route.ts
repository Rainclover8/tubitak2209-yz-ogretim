import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { badRequest, forbidden, readJson, unauthorized } from "@/lib/api";
import { allModulesCompleted, getPosttest, getPretest } from "@/lib/learning";
import { gradeTest, POSTTEST, PRETEST, publicQuestions } from "@/lib/tests";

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
  const [pre, post] = await Promise.all([getPretest(user.id), getPosttest(user.id)]);
  if (post) return NextResponse.json({ completed: true, ...comparison(pre?.score ?? 0, post.score) });
  if (!pre) return forbidden("Önce ön testi tamamlamalısınız.");
  if (!(await allModulesCompleted(user.id))) return forbidden("Son test, tüm modüller tamamlandıktan sonra açılır.");
  return NextResponse.json({ completed: false, questions: publicQuestions(POSTTEST) });
}

export async function POST(req: Request) {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const [pre, existing] = await Promise.all([getPretest(user.id), getPosttest(user.id)]);
  if (!pre) return forbidden("Önce ön testi tamamlamalısınız.");
  if (existing) return forbidden("Son testi zaten tamamladınız.");
  if (!(await allModulesCompleted(user.id))) return forbidden("Son test, tüm modüller tamamlandıktan sonra açılır.");

  const body = await readJson<{ answers?: Record<string, number> }>(req);
  const answers = body?.answers;
  if (!answers || typeof answers !== "object") return badRequest("Cevaplar eksik.");
  if (POSTTEST.some((q) => typeof answers[q.id] !== "number")) return badRequest("Lütfen tüm soruları yanıtlayın.");

  const result = gradeTest(POSTTEST, answers);
  const { error } = await db()
    .from("posttest_results")
    .insert({ user_id: user.id, score: result.score, answers_json: { answers, byTopic: result.byTopic, detail: result.detail } });
  if (error) {
    if (error.code === "23505") return forbidden("Son testi zaten tamamladınız.");
    return NextResponse.json({ error: "Sonuç kaydedilemedi. Lütfen tekrar deneyin." }, { status: 500 });
  }

  // Konu bazlı karşılaştırma
  const preTopics = pre.answers_json.byTopic ?? {};
  const topics = Object.keys(result.byTopic).map((t) => ({
    topic: t,
    pre: preTopics[t]?.correct ?? 0,
    post: result.byTopic[t].correct,
    total: result.byTopic[t].total,
  }));

  return NextResponse.json({ completed: true, ...comparison(pre.score, result.score), topics, pretestTotal: PRETEST.length });
}
