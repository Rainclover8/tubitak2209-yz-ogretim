import Link from "next/link";
import { Award, CheckCircle2, ClipboardList, Lock, MessageSquareText, PlayCircle, Trophy } from "lucide-react";
import { PageShell } from "@/components/app-header";
import { LevelBadge } from "@/components/level-badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, Progress } from "@/components/ui/misc";
import { requireUser } from "@/lib/auth";
import { getModulesForStudent, getPosttest, getPretest, type ModuleWithStatus } from "@/lib/learning";
import { POSTTEST } from "@/lib/tests";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage({ searchParams }: { searchParams: { dogrulandi?: string; sifre?: string } }) {
  const user = await requireUser("student");
  const [pretest, posttest, modules] = await Promise.all([
    getPretest(user.id),
    getPosttest(user.id),
    getModulesForStudent(user.id),
  ]);
  const completed = modules.filter((m) => m.status === "completed").length;
  const percent = modules.length ? Math.round((completed / modules.length) * 100) : 0;
  const allDone = modules.length > 0 && completed === modules.length;
  const firstName = user.name.split(" ")[0];

  return (
    <PageShell user={user}>
      <div className="space-y-6">
        {searchParams.dogrulandi && <Alert variant="success">E-posta adresin doğrulandı. Hoş geldin! 🎉</Alert>}
        {searchParams.sifre === "guncellendi" && <Alert variant="success">Şifren güncellendi.</Alert>}
        {/* Karşılama */}
        <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Hoş geldin, {firstName}! 👋</h1>
            <p className="mt-1 text-slate-600">Dijital ve yapay zekâ okuryazarlığı öğrenme yolun.</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-500">Seviyen:</span>
            <LevelBadge level={pretest?.level ?? null} className="px-3 py-1 text-sm" />
          </div>
        </section>

        {!pretest ? (
          <Card className="border-primary-200 bg-primary-50">
            <CardContent className="flex flex-col items-start gap-4 pt-6 sm:flex-row sm:items-center">
              <ClipboardList className="h-10 w-10 shrink-0 text-primary" aria-hidden />
              <div className="flex-1">
                <h2 className="text-lg font-bold text-primary-900">İlk adım: Ön Test</h2>
                <p className="text-sm text-primary-900/80">
                  Seviyeni belirlemek ve sana özel öğrenme yolunu açmak için 15 soruluk ön testi çöz.
                </p>
              </div>
              <Link href="/pretest" className={buttonVariants({ size: "lg" })}>
                Ön Teste Başla
              </Link>
            </CardContent>
          </Card>
        ) : (
          /* İlerleme */
          <Card>
            <CardContent className="space-y-3 pt-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Genel İlerleme</p>
                  <p className="text-3xl font-extrabold text-primary">%{percent}</p>
                </div>
                <p className="text-sm font-semibold text-slate-600">
                  {completed} / {modules.length} modül tamamlandı
                </p>
              </div>
              <Progress value={percent} className="h-5" barClassName={allDone ? "bg-emerald-500" : undefined} />
            </CardContent>
          </Card>
        )}

        {/* Modüller */}
        <section>
          <h2 className="mb-3 text-lg font-bold text-slate-900">Modüller</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => (
              <div key={m.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                <ModuleCard module={m} index={i + 1} />
              </div>
            ))}
          </div>
        </section>

        {/* Prompt alıştırması + Son test */}
        <section className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <MessageSquareText className="h-8 w-8 text-primary" aria-hidden />
              <CardTitle>Prompt Yazma Alıştırması</CardTitle>
              <CardDescription>
                Senaryoya uygun bir prompt yaz, yapay zekâ netlik, bağlam ve amaç açısından değerlendirsin.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/prompt-exercise"
                className={cn(buttonVariants({ variant: pretest ? "secondary" : "outline" }), !pretest && "pointer-events-none opacity-50")}
                aria-disabled={!pretest}
              >
                Alıştırmaya Git
              </Link>
            </CardContent>
          </Card>

          <Card className={cn(allDone && !posttest && "border-emerald-300 ring-2 ring-emerald-200")}>
            <CardHeader>
              <Trophy className={cn("h-8 w-8", allDone ? "text-emerald-600" : "text-slate-300")} aria-hidden />
              <CardTitle>Son Test</CardTitle>
              <CardDescription>
                {posttest
                  ? `Son testi tamamladın: ${posttest.score}/${POSTTEST.length} (ön test: ${pretest?.score ?? "-"}/${POSTTEST.length})`
                  : allDone
                    ? "Tüm modülleri tamamladın! Gelişimini görmek için son testi çöz."
                    : "Tüm modüller tamamlandığında açılır."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {allDone ? (
                <div className="flex flex-wrap gap-2">
                  <Link href="/posttest" className={buttonVariants({ variant: "success" })}>
                    {posttest ? "Sonuçlarımı Gör" : "Son Teste Başla"}
                  </Link>
                  {posttest && (
                    <Link href="/certificate" className={buttonVariants({ variant: "outline" })}>
                      <Award /> Başarı Belgem
                    </Link>
                  )}
                </div>
              ) : (
                <span className={cn(buttonVariants({ variant: "outline" }), "cursor-not-allowed opacity-50")}>
                  <Lock /> Kilitli
                </span>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </PageShell>
  );
}

function ModuleCard({ module: m, index }: { module: ModuleWithStatus; index: number }) {
  const locked = m.status === "locked";
  const done = m.status === "completed";
  const body = (
    <Card
      className={cn(
        "flex h-full flex-col transition",
        done && "border-emerald-300 bg-emerald-50/50",
        locked && "bg-slate-50 opacity-70",
        !locked && "hover:-translate-y-0.5 hover:shadow-md"
      )}
    >
      <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-extrabold",
            done ? "bg-emerald-500 text-white" : locked ? "bg-slate-200 text-slate-400" : "bg-primary text-white"
          )}
        >
          {done ? <CheckCircle2 className="h-6 w-6" aria-label="Tamamlandı" /> : locked ? <Lock className="h-5 w-5" aria-label="Kilitli" /> : index}
        </span>
        {done ? (
          <Badge className="bg-emerald-100 text-emerald-800">Tamamlandı</Badge>
        ) : locked ? (
          <Badge className="bg-slate-200 text-slate-600">Kilitli</Badge>
        ) : (
          <Badge className="bg-primary-100 text-primary">
            <PlayCircle className="h-3.5 w-3.5" /> Başla
          </Badge>
        )}
      </CardHeader>
      <CardContent className="flex-1">
        <h3 className="font-bold leading-snug text-slate-900">{m.title}</h3>
        <p className="mt-1 line-clamp-3 text-sm text-slate-600">{m.description}</p>
      </CardContent>
    </Card>
  );
  return locked ? (
    <div aria-disabled title="Önceki modülü tamamlayınca açılır">
      {body}
    </div>
  ) : (
    <Link href={`/module/${m.id}`} className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
      {body}
    </Link>
  );
}
