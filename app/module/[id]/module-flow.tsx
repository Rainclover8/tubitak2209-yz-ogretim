"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Bot, CheckCircle2, Loader2, PartyPopper, RotateCcw, ThumbsUp, XCircle } from "lucide-react";
import { VideoPlayer, type VideoPlayerHandle } from "@/components/video-player";
import { ModuleSteps } from "@/components/module-steps";
import type { ModuleStep } from "@/lib/types";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge } from "@/components/ui/misc";
import { cn } from "@/lib/utils";

type PublicQuestion = { id: number; question_text: string; options: string[] };
type AnswerResult = {
  isCorrect: boolean;
  feedback: string;
  feedbackSource: "ai" | "fallback";
  explanation: string | null;
  nextModuleId: number | null;
  allDone: boolean;
  nextQuestion: PublicQuestion | null;
};

type Stage = "learn" | "question" | "correct" | "wrong";

export function ModuleFlow({
  module: m,
  position,
  initialQuestion,
}: {
  module: { id: number; title: string; description: string; content_text: string; steps: ModuleStep[]; video_url: string | null; completed: boolean };
  position: { index: number; total: number };
  initialQuestion: PublicQuestion | null;
}) {
  const router = useRouter();
  const videoRef = useRef<VideoPlayerHandle>(null);
  const questionRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>("learn");
  const [question, setQuestion] = useState<PublicQuestion | null>(initialQuestion);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function showQuestion() {
    setStage("question");
    setSelected(null);
    setResult(null);
    setTimeout(() => questionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  async function submit() {
    if (selected === null || !question) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ moduleId: m.id, questionId: question.id, answer: selected }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Bir hata oluştu.");
      setResult(data);
      if (data.isCorrect) {
        setStage("correct");
        router.refresh(); // dashboard ilerlemesi güncellensin
      } else {
        setStage("wrong");
        if (data.nextQuestion) setQuestion(data.nextQuestion);
        videoRef.current?.replay(); // Yanlış cevapta video baştan oynatılır
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Bir hata oluştu.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/dashboard" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Modüllere dön
        </Link>
        <span className="text-sm font-semibold text-slate-500">
          Modül {position.index} / {position.total}
          {m.completed && <Badge className="ml-2 bg-emerald-100 text-emerald-800">Tamamlandı</Badge>}
        </span>
      </div>

      {/* 1. Açıklama metni */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-primary">{m.title}</CardTitle>
          <p className="text-slate-600">{m.description}</p>
        </CardHeader>
        <CardContent>
          <div className="whitespace-pre-line rounded-lg bg-slate-50 p-4 leading-relaxed text-slate-800 sm:p-5">{m.content_text}</div>
        </CardContent>
      </Card>

      {/* 2. Video */}
      <ModuleSteps steps={m.steps} />

      <VideoPlayer ref={videoRef} url={m.video_url} title={m.title} />

      {/* 3. Hazırım */}
      {stage === "learn" && (
        <div className="text-center">
          <Button size="lg" onClick={showQuestion} disabled={!question}>
            <ThumbsUp /> Hazırım — Soruya Geç
          </Button>
          <p className="mt-2 text-sm text-slate-500">Metni okuyup videoyu izledikten sonra doğrulama sorusuna geç.</p>
        </div>
      )}

      {/* 4. Doğrulama sorusu */}
      {stage === "question" && question && (
        <div ref={questionRef} className="scroll-mt-24">
          <Card className="border-primary-200">
            <CardHeader>
              <Badge className="w-fit bg-primary-50 text-primary">Doğrulama Sorusu</Badge>
              <CardTitle className="text-lg sm:text-xl">{question.question_text}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2.5" role="radiogroup">
                {question.options.map((opt, i) => (
                  <button
                    key={i}
                    role="radio"
                    aria-checked={selected === i}
                    onClick={() => setSelected(i)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-lg border-2 p-3.5 text-left transition-colors",
                      selected === i ? "border-primary bg-primary-50" : "border-slate-200 hover:border-primary-200 hover:bg-slate-50"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold",
                        selected === i ? "border-primary bg-primary text-white" : "border-slate-300 text-slate-500"
                      )}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="pt-0.5">{opt}</span>
                  </button>
                ))}
              </div>
              {error && <Alert variant="error">{error}</Alert>}
              <Button size="lg" className="w-full" onClick={submit} disabled={selected === null || submitting}>
                {submitting ? <Loader2 className="animate-spin" /> : <CheckCircle2 />}
                {submitting ? "Yapay zekâ değerlendiriyor..." : "Cevabı Gönder"}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 5a. Doğru */}
      {stage === "correct" && result && (
        <Card className="border-emerald-300 bg-emerald-50">
          <CardContent className="space-y-4 pt-6 text-center">
            <PartyPopper className="mx-auto h-12 w-12 text-emerald-600" aria-hidden />
            <h2 className="text-2xl font-extrabold text-emerald-800">Tebrikler! Doğru cevap 🎉</h2>
            <Feedback text={result.feedback} source={result.feedbackSource} tone="success" />
            {result.nextModuleId ? (
              <Link href={`/module/${result.nextModuleId}`} className={buttonVariants({ size: "lg", variant: "success" })}>
                Sonraki Modüle Geç <ArrowRight />
              </Link>
            ) : (
              <div className="space-y-3">
                <p className="font-semibold text-emerald-900">Tüm modülleri tamamladın! Şimdi son teste geçebilirsin.</p>
                <Link href="/posttest" className={buttonVariants({ size: "lg", variant: "success" })}>
                  Son Teste Git <ArrowRight />
                </Link>
              </div>
            )}
            <div>
              <Link href="/dashboard" className="text-sm font-semibold text-emerald-800 hover:underline">
                Panele dön
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 5b. Yanlış */}
      {stage === "wrong" && result && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="space-y-4 pt-6 text-center">
            <XCircle className="mx-auto h-12 w-12 text-red-500" aria-hidden />
            <h2 className="text-xl font-extrabold text-red-800">Bu sefer olmadı, ama sorun değil!</h2>
            <Feedback text={result.feedback} source={result.feedbackSource} tone="error" />
            <p className="text-sm text-red-900/80">
              Video baştan oynatıldı. Videoyu tekrar izleyip metne göz attıktan sonra yeniden dene — farklı bir soru gelecek.
            </p>
            <Button size="lg" onClick={showQuestion}>
              <RotateCcw /> Tekrar Dene
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Feedback({ text, source, tone }: { text: string; source: "ai" | "fallback"; tone: "success" | "error" }) {
  return (
    <div
      className={cn(
        "mx-auto max-w-2xl rounded-lg border bg-white p-4 text-left",
        tone === "success" ? "border-emerald-200" : "border-red-200"
      )}
    >
      <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
        <Bot className="h-4 w-4" aria-hidden />
        {source === "ai" ? "Yapay zekâ geri bildirimi" : "Açıklama"}
      </p>
      <p className="whitespace-pre-line leading-relaxed text-slate-800">{text}</p>
    </div>
  );
}
