import Link from "next/link";
import { BarChart3, ChevronRight, Download, TrendingUp, Users } from "lucide-react";
import { PageShell } from "@/components/app-header";
import { LevelBadge } from "@/components/level-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Progress } from "@/components/ui/misc";
import { buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { getStudentStats, getSummary } from "@/lib/stats";
import { db } from "@/lib/supabase/admin";
import { TeacherAdmin, type TeacherRow } from "./teacher-admin";

/** Öğretmen listesi: yetki listesindeki e-postalar + rolü öğretmen olan hesaplar. */
async function getTeacherRows(): Promise<TeacherRow[]> {
  const [{ data: listed }, { data: staff }] = await Promise.all([
    db().from("teacher_emails").select("email"),
    db().from("profiles").select("email, role").in("role", ["teacher", "admin"]),
  ]);
  const roles = new Map((staff ?? []).map((t: { email: string; role: string }) => [t.email.toLowerCase(), t.role]));
  const emails = new Set([...(listed ?? []).map((t: { email: string }) => t.email), ...roles.keys()]);
  return [...emails]
    .sort()
    .map((email) => ({ email, registered: roles.has(email), admin: roles.get(email) === "admin" }));
}

export const dynamic = "force-dynamic";

const fmt = (n: number | null, digits = 1) => (n == null ? "—" : n.toLocaleString("tr-TR", { maximumFractionDigits: digits }));

export default async function TeacherPage({ searchParams }: { searchParams: { sifre?: string } }) {
  const user = await requireUser("teacher");
  const isAdmin = user.role === "admin";
  const [stats, teacherRows] = await Promise.all([getStudentStats(), getTeacherRows()]);
  const s = getSummary(stats);

  return (
    <PageShell user={user}>
      <div className="space-y-6">
        {searchParams.sifre === "guncellendi" && <Alert variant="success">Şifren güncellendi.</Alert>}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Öğretmen Paneli</h1>
            <p className="text-slate-600">Ön test – son test sonuçları ve öğrenci ilerlemesi</p>
          </div>
          {/* CSV yalnızca bu tarayıcıya indirilir; hiçbir yere gönderilmez */}
          <a href="/api/teacher/export" className={buttonVariants({ variant: "outline" })} download>
            <Download /> CSV olarak indir
          </a>
        </div>

        {/* Toplu istatistikler */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard icon={<Users />} label="Öğrenci" value={String(s.studentCount)} sub={`${s.pretestCount} ön test · ${s.posttestCount} son test`} />
          <StatCard icon={<BarChart3 />} label="Ort. Ön Test" value={fmt(s.avgPretest)} sub={`/ ${s.maxScore} puan`} />
          <StatCard icon={<BarChart3 />} label="Ort. Son Test" value={fmt(s.avgPosttest)} sub={`/ ${s.postMaxScore} puan`} />
          <StatCard
            icon={<TrendingUp />}
            label="Gelişim"
            value={s.improvementPercent == null ? "—" : `%${fmt(s.improvementPercent)}`}
            sub={s.pairedCount ? `${s.pairedCount} öğrencinin eşleştirilmiş ort.` : "Her iki testi tamamlayan yok"}
            highlight={s.improvementPercent != null && s.improvementPercent > 0}
          />
        </div>

        {/* Öğrenci listesi */}
        <Card>
          <CardHeader>
            <CardTitle>Öğrenciler</CardTitle>
          </CardHeader>
          <CardContent className="px-0 sm:px-0">
            {/* Masaüstü tablo */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Öğrenci</th>
                    <th className="px-3 py-3">Seviye</th>
                    <th className="px-3 py-3 text-center">Ön Test</th>
                    <th className="px-3 py-3 text-center">Son Test</th>
                    <th className="px-3 py-3 text-center">Fark</th>
                    <th className="px-3 py-3">Modüller</th>
                    <th className="px-3 py-3 text-center">Prompt</th>
                    <th className="px-6 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {stats.map((st) => {
                    const diff = st.pretestScore != null && st.posttestScore != null ? st.posttestScore - st.pretestScore : null;
                    return (
                      <tr key={st.id} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="px-6 py-3">
                          <p className="font-semibold text-slate-900">{st.name}</p>
                          <p className="text-xs text-slate-500">{st.email}</p>
                        </td>
                        <td className="px-3 py-3">
                          <LevelBadge level={st.level} />
                        </td>
                        <td className="px-3 py-3 text-center font-semibold">{st.pretestScore ?? "—"}</td>
                        <td className="px-3 py-3 text-center font-semibold">{st.posttestScore ?? "—"}</td>
                        <td
                          className={`px-3 py-3 text-center font-bold ${diff == null ? "text-slate-400" : diff > 0 ? "text-emerald-600" : diff < 0 ? "text-red-600" : "text-slate-500"}`}
                        >
                          {diff == null ? "—" : diff > 0 ? `+${diff}` : diff}
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-2">
                            <Progress value={st.totalModules ? (st.completedModules / st.totalModules) * 100 : 0} className="h-2 w-20" />
                            <span className="text-xs font-semibold text-slate-600">
                              {st.completedModules}/{st.totalModules}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-center">
                          {st.promptCount}
                          {st.avgPromptScore != null && <span className="text-xs text-slate-500"> (ort. {fmt(st.avgPromptScore)})</span>}
                        </td>
                        <td className="px-6 py-3 text-right">
                          <Link href={`/teacher/student/${st.id}`} className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
                            Detay <ChevronRight className="h-4 w-4" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobil kartlar */}
            <div className="divide-y divide-slate-100 md:hidden">
              {stats.map((st) => (
                <Link key={st.id} href={`/teacher/student/${st.id}`} className="block px-5 py-4 hover:bg-slate-50">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">{st.name}</p>
                    <LevelBadge level={st.level} />
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    Ön: {st.pretestScore ?? "—"} · Son: {st.posttestScore ?? "—"} · Modül: {st.completedModules}/{st.totalModules} ·
                    Prompt: {st.promptCount}
                  </p>
                </Link>
              ))}
            </div>
            {stats.length === 0 && (
              <p className="px-6 py-8 text-center text-slate-500">
                Henüz kayıtlı öğrenci yok. Öğrenciler <strong>/signup</strong> sayfasından okul e-postalarıyla kayıt olabilir.
              </p>
            )}
          </CardContent>
        </Card>
        {isAdmin && <TeacherAdmin rows={teacherRows} me={user.email.toLowerCase()} />}

        <p className="text-xs text-slate-500">
          Gelişim yüzdesi, her iki testi de tamamlayan öğrencilerin ortalamaları üzerinden hesaplanır: (ort. son − ort. ön) / ort. ön × 100.
        </p>
      </div>
    </PageShell>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <Card className={highlight ? "border-emerald-300 bg-emerald-50" : undefined}>
      <CardContent className="pt-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-primary">
          {icon}
          {label}
        </div>
        <p className="mt-1 text-3xl font-extrabold text-slate-900">{value}</p>
        <p className="text-xs text-slate-500">{sub}</p>
      </CardContent>
    </Card>
  );
}
