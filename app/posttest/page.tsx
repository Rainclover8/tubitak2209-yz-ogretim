import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { PageShell } from "@/components/app-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { allModulesCompleted, getPosttest, getPretest } from "@/lib/learning";
import { POSTTEST, publicQuestions } from "@/lib/tests";
import { PosttestClient, type Comparison } from "./posttest-client";

export const dynamic = "force-dynamic";

type Breakdown = Record<string, { correct: number; total: number }>;

export default async function PosttestPage() {
  const user = await requireUser("student");
  const pre = getPretest(user.id);
  if (!pre) redirect("/pretest");
  const post = getPosttest(user.id);

  if (post) {
    const preTopics = (JSON.parse(pre.answers_json).byTopic ?? {}) as Breakdown;
    const postTopics = (JSON.parse(post.answers_json).byTopic ?? {}) as Breakdown;
    const comparison: Comparison = {
      pretestScore: pre.score,
      posttestScore: post.score,
      total: POSTTEST.length,
      gain: post.score - pre.score,
      gainPercent: Math.round(((post.score - pre.score) / POSTTEST.length) * 100),
      topics: Object.keys(postTopics).map((t) => ({
        topic: t,
        pre: preTopics[t]?.correct ?? 0,
        post: postTopics[t].correct,
        total: postTopics[t].total,
      })),
    };
    return (
      <PageShell user={user}>
        <PosttestClient questions={[]} initialResult={comparison} />
      </PageShell>
    );
  }

  if (!allModulesCompleted(user.id)) {
    return (
      <PageShell user={user}>
        <Card className="mx-auto max-w-lg text-center">
          <CardContent className="space-y-4 pt-8">
            <Lock className="mx-auto h-12 w-12 text-slate-400" aria-hidden />
            <h1 className="text-xl font-bold">Son test henüz kilitli</h1>
            <p className="text-slate-600">Son test, öğrenme yolundaki tüm modülleri tamamladığında açılır.</p>
            <Link href="/dashboard" className={buttonVariants()}>
              Modüllere dön
            </Link>
          </CardContent>
        </Card>
      </PageShell>
    );
  }

  return (
    <PageShell user={user}>
      <PosttestClient questions={publicQuestions(POSTTEST)} initialResult={null} />
    </PageShell>
  );
}
