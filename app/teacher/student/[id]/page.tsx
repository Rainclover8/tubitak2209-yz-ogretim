import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, Lock } from "lucide-react";
import { PageShell } from "@/components/app-header";
import { LevelBadge } from "@/components/level-badge";
import { PromptAnalysisView } from "@/components/prompt-analysis-view";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { db, must } from "@/lib/supabase/admin";
import type { Profile, PromptExerciseRow } from "@/lib/types";
import { getModulesForStudent, getPosttest, getPretest } from "@/lib/learning";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function StudentDetailPage({ params }: { params: { id: string } }) {
  const teacher = await requireUser("teacher");
  const { data: student } = await db()
    .from("profiles")
    .select("*")
    .eq("id", params.id)
    .eq("role", "student")
    .maybeSingle<Profile>();
  if (!student) notFound();

  const [pre, post, modules, promptsRes] = await Promise.all([
    getPretest(student.id),
    getPosttest(student.id),
    getModulesForStudent(student.id),
    db().from("prompt_exercises").select("*").eq("user_id", student.id).order("submitted_at", { ascending: false }),
  ]);
  const prompts = (must(promptsRes, "Promptlar okunamadı") ?? []) as PromptExerciseRow[];

  return (
    <PageShell user={teacher}>
      <div className="space-y-6">
        <Link href="/teacher" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Öğrenci listesine dön
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold text-slate-900">{student.full_name}</h1>
          <LevelBadge level={pre?.level ?? null} />
          <span className="text-sm text-slate-500">{student.email} · kayıt: {formatDate(student.created_at)}</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-5">
              <p className="text-sm font-semibold text-slate-500">Ön Test</p>
              <p className="text-3xl font-extrabold">{pre ? `${pre.score}/15` : "—"}</p>
              <p className="text-xs text-slate-500">{pre ? formatDate(pre.taken_at) : "Yapılmadı"}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <p className="text-sm font-semibold text-slate-500">Son Test</p>
              <p className="text-3xl font-extrabold">{post ? `${post.score}/15` : "—"}</p>
              <p className="text-xs text-slate-500">{post ? formatDate(post.taken_at) : "Yapılmadı"}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-5">
              <p className="text-sm font-semibold text-slate-500">Gelişim</p>
              <p className="text-3xl font-extrabold text-emerald-600">
                {pre && post ? `${post.score - pre.score >= 0 ? "+" : ""}${post.score - pre.score}` : "—"}
              </p>
              <p className="text-xs text-slate-500">doğru sayısı farkı</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Modül İlerlemesi</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-slate-100">
              {modules.map((m) => (
                <li key={m.id} className="flex items-center gap-3 py-2.5 text-sm">
                  {m.status === "completed" ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" aria-label="Tamamlandı" />
                  ) : m.status === "locked" ? (
                    <Lock className="h-5 w-5 text-slate-300" aria-label="Kilitli" />
                  ) : (
                    <Circle className="h-5 w-5 text-primary" aria-label="Açık" />
                  )}
                  <span className="flex-1 font-medium">{m.title}</span>
                  <span className="text-xs text-slate-500">{m.attempts} deneme</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Prompt Alıştırması Geçmişi ({prompts.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {prompts.length === 0 && <p className="text-sm text-slate-500">Henüz alıştırma yapılmadı.</p>}
            {prompts.map((p) => (
              <details key={p.id} className="group rounded-lg border border-slate-200">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-3 hover:bg-slate-50">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {p.ai_score ?? "-"}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{p.prompt_text}</span>
                    <span className="block text-xs text-slate-500">{formatDate(p.submitted_at)}</span>
                  </span>
                </summary>
                <div className="space-y-3 border-t border-slate-200 p-4">
                  {p.scenario && <p className="text-sm text-slate-500">Senaryo: {p.scenario}</p>}
                  <blockquote className="whitespace-pre-line rounded-md bg-slate-50 p-3 text-sm italic">{p.prompt_text}</blockquote>
                  {p.ai_analysis ? (
                    <PromptAnalysisView a={p.ai_analysis} />
                  ) : (
                    <p className="text-sm">{p.ai_feedback}</p>
                  )}
                </div>
              </details>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
