"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ClipboardList, Sparkles } from "lucide-react";
import { TestRunner, type PublicTestQuestion } from "@/components/test-runner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/misc";
import type { Level } from "@/lib/levels";
import { cn } from "@/lib/utils";

type Result = {
  score: number;
  total: number;
  level: Level;
  levelLabel: string;
  byTopic: Record<string, { correct: number; total: number }>;
};

const LEVEL_MESSAGES: Record<Level, string> = {
  beginner:
    "Temelden başlayacağız. Modüller seni adım adım BYS'den yapay zekâya kadar götürecek. Her modülde kısa bir video ve bir doğrulama sorusu var.",
  intermediate:
    "Güzel bir temelin var! Öğrenme yolun bilgini pekiştirecek ve eksik kaldığın konulara odaklanacak şekilde hazırlandı.",
  advanced:
    "Harika bir sonuç! Dijital okuryazarlıkta güçlüsün. Öğrenme yolunda ileri düzey içeriklere de erişebileceksin.",
};

export function PretestClient({ questions }: { questions: PublicTestQuestion[] }) {
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  if (result) {
    const weak = Object.entries(result.byTopic)
      .filter(([, v]) => v.correct / v.total < 0.67)
      .map(([k]) => k);
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <Card className="overflow-hidden">
          <div className="bg-primary px-6 py-8 text-center text-white">
            <Sparkles className="mx-auto mb-2 h-10 w-10" aria-hidden />
            <p className="text-primary-100">Ön test tamamlandı</p>
            <p className="mt-1 text-5xl font-extrabold">
              {result.score}
              <span className="text-2xl text-primary-200">/{result.total}</span>
            </p>
            <p className="mt-3 inline-block rounded-full bg-white px-4 py-1 text-lg font-bold text-primary">
              Seviyen: {result.levelLabel}
            </p>
          </div>
          <CardContent className="space-y-5 pt-6">
            <p className="text-slate-700">{LEVEL_MESSAGES[result.level]}</p>
            <div className="space-y-3">
              <h2 className="font-bold text-slate-900">Konu bazında sonuçların</h2>
              {Object.entries(result.byTopic).map(([topic, v]) => (
                <div key={topic}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-semibold">{topic}</span>
                    <span className="text-slate-500">
                      {v.correct}/{v.total}
                    </span>
                  </div>
                  <Progress value={(v.correct / v.total) * 100} className="h-2" />
                </div>
              ))}
            </div>
            {weak.length > 0 && (
              <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                <strong>Odaklanman gereken konular:</strong> {weak.join(", ")}
              </p>
            )}
            <Link href="/dashboard" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
              Öğrenme yoluma git <ArrowRight />
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!started) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <ClipboardList className="mb-2 h-10 w-10 text-primary" aria-hidden />
          <CardTitle className="text-2xl">Ön Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-700">
          <p>
            Bu test, dijital ve yapay zekâ okuryazarlığındaki mevcut seviyeni belirlemek için hazırlandı. Sonucuna göre
            sana özel bir öğrenme yolu oluşturulacak.
          </p>
          <ul className="list-inside list-disc space-y-1 text-sm">
            <li>{questions.length} çoktan seçmeli soru</li>
            <li>Konular: BYS, LMS, e-posta, KVKK, dijital güvenlik, yapay zekâ</li>
            <li>Süre sınırı yok — acele etme, bilmediğin soruda en mantıklı seçeneği işaretle</li>
            <li>Test yalnızca bir kez yapılır; not ortalamanı etkilemez</li>
          </ul>
          <Button size="lg" className="w-full" onClick={() => setStarted(true)}>
            Teste Başla <ArrowRight />
          </Button>
        </CardContent>
      </Card>
    );
  }

  return <TestRunner<Result> endpoint="/api/pretest" questions={questions} title="Ön Test" onComplete={setResult} />;
}
