"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Trophy } from "lucide-react";
import { Confetti } from "@/components/confetti";
import { TestRunner, type PublicTestQuestion } from "@/components/test-runner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fromSuffix, toSuffix } from "@/lib/turkish";

export type Comparison = {
  pretestScore: number;
  posttestScore: number;
  total: number;
  gain: number;
  gainPercent: number;
  topics?: { topic: string; pre: number; post: number; total: number }[];
};

export function PosttestClient({
  questions,
  initialResult,
}: {
  questions: PublicTestQuestion[];
  initialResult: Comparison | null;
}) {
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<Comparison | null>(initialResult);

  if (result) return <ResultView r={result} />;

  if (!started) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <Trophy className="mb-2 h-10 w-10 text-emerald-600" aria-hidden />
          <CardTitle className="text-2xl">Son Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-700">
          <p>
            Tebrikler, tüm modülleri tamamladın! Bu test ön testle aynı konuları farklı sorularla ölçer. Sonunda ön test ve
            son test puanlarını karşılaştırarak gelişimini göreceksin.
          </p>
          <ul className="list-inside list-disc space-y-1 text-sm">
            <li>{questions.length} çoktan seçmeli soru</li>
            <li>Süre sınırı yok</li>
            <li>Test yalnızca bir kez yapılır</li>
          </ul>
          <Button size="lg" variant="success" className="w-full" onClick={() => setStarted(true)}>
            Son Teste Başla <ArrowRight />
          </Button>
        </CardContent>
      </Card>
    );
  }

  return <TestRunner<Comparison> endpoint="/api/posttest" questions={questions} title="Son Test" onComplete={setResult} />;
}

function ResultView({ r }: { r: Comparison }) {
  const improved = r.gain > 0;
  const message = improved
    ? `Puanın ${fromSuffix(r.pretestScore)} ${toSuffix(r.posttestScore)} yükseldi!`
    : r.gain === 0
      ? `Puanın ${r.pretestScore} ile aynı kaldı — bilgini korudun!`
      : `Puanın ${fromSuffix(r.pretestScore)} ${toSuffix(r.posttestScore)} değişti. Modülleri tekrar gözden geçirebilirsin.`;
  const max = r.total;

  return (
    <div className="mx-auto max-w-2xl animate-fade-up space-y-5">
      <Confetti />
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-br from-emerald-500 to-primary px-6 py-8 text-center text-white">
          <Award className="mx-auto mb-2 h-12 w-12 animate-float text-amber-300" aria-hidden />
          <p className="mb-1 text-sm font-bold uppercase tracking-widest text-white/80">Tebrikler, programı tamamladın!</p>
          <p className="text-2xl font-extrabold sm:text-3xl">{message}</p>
          <p className="mt-1 text-white/90">Son test puanın: <b>{r.posttestScore}/{r.total}</b></p>
          {improved && <p className="mt-2 text-lg text-white/90">+{r.gain} doğru · %{r.gainPercent} gelişim</p>}
        </div>
        <CardContent className="space-y-6 pt-6">
          {/* Karşılaştırma çubukları */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Ön Test", value: r.pretestScore, color: "bg-slate-400" },
              { label: "Son Test", value: r.posttestScore, color: "bg-emerald-500" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center">
                <div className="flex h-48 w-20 items-end overflow-hidden rounded-lg bg-slate-100">
                  <div className={`${b.color} w-full rounded-t-lg transition-all`} style={{ height: `${(b.value / max) * 100}%` }} />
                </div>
                <p className="mt-2 text-2xl font-extrabold">
                  {b.value}
                  <span className="text-base text-slate-400">/{max}</span>
                </p>
                <p className="text-sm font-semibold text-slate-500">{b.label}</p>
              </div>
            ))}
          </div>

          {r.topics && r.topics.length > 0 && (
            <div>
              <h2 className="mb-2 font-bold text-slate-900">Konu bazında karşılaştırma</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-slate-500">
                      <th className="py-2">Konu</th>
                      <th className="py-2 text-center">Ön</th>
                      <th className="py-2 text-center">Son</th>
                      <th className="py-2 text-center">Fark</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.topics.map((t) => {
                      const d = t.post - t.pre;
                      return (
                        <tr key={t.topic} className="border-b last:border-0">
                          <td className="py-2 font-semibold">{t.topic}</td>
                          <td className="py-2 text-center">
                            {t.pre}/{t.total}
                          </td>
                          <td className="py-2 text-center">
                            {t.post}/{t.total}
                          </td>
                          <td
                            className={`py-2 text-center font-bold ${d > 0 ? "text-emerald-600" : d < 0 ? "text-red-600" : "text-slate-400"}`}
                          >
                            {d > 0 ? `+${d}` : d}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="grid gap-2 sm:grid-cols-2">
            <Link href="/certificate" className={`${buttonVariants({ size: "lg", variant: "success" })} w-full`}>
              <Award /> Başarı belgemi al (PDF)
            </Link>
            <Link href="/dashboard" className={`${buttonVariants({ size: "lg", variant: "outline" })} w-full`}>
              Panele dön
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
