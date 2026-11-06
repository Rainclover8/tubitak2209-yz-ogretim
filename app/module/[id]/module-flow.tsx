"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  HelpCircle,
  ListChecks,
  Loader2,
  PartyPopper,
  PlayCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { VideoPlayer, type VideoPlayerHandle } from "@/components/video-player";
import { StepImage } from "@/components/module-steps";
import type { Hotspot, ModuleStep } from "@/lib/types";
import { HotspotImage } from "@/components/sim/hotspot-image";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, Progress } from "@/components/ui/misc";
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

/** learn: adımlar tek tek → question → correct | wrong → (isteğe bağlı) video → question */
type Stage = "learn" | "question" | "correct" | "wrong" | "video";

type Slide = { title: string; text: string; image?: string; hotspots?: Hotspot[]; intro?: boolean };

/** Video gerçekten var mı? YouTube bağlantısı varsayılan olarak var sayılır; dosya ise HEAD ile kontrol edilir. */
function useVideoAvailable(url: string | null) {
  const [available, setAvailable] = useState<boolean | null>(url ? null : false);
  useEffect(() => {
    if (!url) return setAvailable(false);
    if (/youtu\.?be/.test(url)) return setAvailable(true);
    let cancelled = false;
    fetch(url, { method: "HEAD" })
      .then((r) => !cancelled && setAvailable(r.ok))
      .catch(() => !cancelled && setAvailable(false));
    return () => {
      cancelled = true;
    };
  }, [url]);
  return available;
}

export function ModuleFlow({
  module: m,
  position,
  initialQuestion,
}: {
  module: {
    id: number;
    title: string;
    description: string;
    content_text: string;
    steps: ModuleStep[];
    video_url: string | null;
    completed: boolean;
  };
  position: { index: number; total: number };
  initialQuestion: PublicQuestion | null;
}) {
  const router = useRouter();
  const topRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<VideoPlayerHandle>(null);
  const videoAvailable = useVideoAvailable(m.video_url);

  const slides: Slide[] = [{ title: "Bu modülde", text: m.content_text, intro: true }, ...m.steps];
  const [slide, setSlide] = useState(0);
  const [stage, setStage] = useState<Stage>("learn");
  const [question, setQuestion] = useState<PublicQuestion | null>(initialQuestion);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [wrongCount, setWrongCount] = useState(0);

  const scrollTop = () => setTimeout(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);

  const goStage = useCallback((s: Stage) => {
    setStage(s);
    if (s === "question") {
      setSelected(null);
      setError(null);
    }
    scrollTop();
  }, []);

  const goSlide = useCallback(
    (i: number) => {
      setSlide(Math.max(0, Math.min(slides.length - 1, i)));
      scrollTop();
    },
    [slides.length]
  );

  // Klavye: ← → ile adımlar arasında gezin
  useEffect(() => {
    if (stage !== "learn") return;
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector("[role=dialog]")) return;
      if (e.key === "ArrowRight") slide < slides.length - 1 ? goSlide(slide + 1) : goStage("question");
      if (e.key === "ArrowLeft") goSlide(slide - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, slide, slides.length, goSlide, goStage]);

  // Video açılınca baştan oynat
  useEffect(() => {
    if (stage === "video") setTimeout(() => videoRef.current?.replay(), 150);
  }, [stage]);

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
        goStage("correct");
        router.refresh(); // panel ilerlemesi güncellensin
      } else {
        setWrongCount((n) => n + 1);
        if (data.nextQuestion) setQuestion(data.nextQuestion);
        goStage("wrong");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Bir hata oluştu.");
    } finally {
      setSubmitting(false);
    }
  }

  const current = slides[slide];
  const isLast = slide === slides.length - 1;

  return (
    <div ref={topRef} className="mx-auto max-w-3xl scroll-mt-24 space-y-5">
      {/* Üst bilgi */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/dashboard" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Modüllere dön
        </Link>
        <span className="text-sm font-semibold text-slate-500">
          Modül {position.index} / {position.total}
          {m.completed && <Badge className="ml-2 bg-emerald-100 text-emerald-800">Tamamlandı</Badge>}
        </span>
      </div>
      <div>
        <h1 className="text-2xl font-extrabold text-primary sm:text-3xl">{m.title}</h1>
        <PhaseBar stage={stage} />
      </div>

      {/* 1) Adımlar — tek tek */}
      {stage === "learn" && (
        <Card>
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-500">
              <span>{current.intro ? "Giriş" : `Adım ${slide} / ${slides.length - 1}`}</span>
              <span>
                {slide + 1} / {slides.length}
              </span>
            </div>
            <Progress value={((slide + 1) / slides.length) * 100} className="h-2" />
            <CardTitle className="flex items-start gap-3 text-xl">
              {!current.intro && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-base font-extrabold text-white">
                  {slide}
                </span>
              )}
              <span className="pt-0.5">{current.title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p
              className={cn(
                "whitespace-pre-line leading-relaxed text-slate-800",
                current.intro && "rounded-lg bg-slate-50 p-4 sm:p-5"
              )}
            >
              {current.text}
            </p>
            {current.image && (current.hotspots?.length ? (
              <HotspotImage src={current.image} alt={current.title} hotspots={current.hotspots} />
            ) : (
              <StepImage src={current.image} alt={current.title} />
            ))}

            <div className="flex items-center justify-between gap-2 pt-2">
              <Button variant="outline" onClick={() => goSlide(slide - 1)} disabled={slide === 0}>
                <ArrowLeft /> Geri
              </Button>
              {isLast ? (
                <Button size="lg" onClick={() => goStage("question")} disabled={!question}>
                  <HelpCircle /> Soruya geç
                </Button>
              ) : (
                <Button size="lg" onClick={() => goSlide(slide + 1)}>
                  İleri <ArrowRight />
                </Button>
              )}
            </div>

            {/* Adım noktaları */}
            {slides.length > 1 && (
              <div className="flex justify-center gap-1.5 pt-1" aria-label="Adımlar">
                {slides.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => goSlide(i)}
                    aria-label={s.intro ? "Giriş" : `Adım ${i}`}
                    aria-current={i === slide}
                    className={cn("h-2.5 rounded-full transition-all", i === slide ? "w-6 bg-primary" : "w-2.5 bg-slate-300 hover:bg-slate-400")}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* 2) Soru */}
      {stage === "question" && question && (
        <Card className="border-primary-200">
          <CardHeader>
            <Badge className="w-fit bg-primary-50 text-primary">
              {wrongCount > 0 ? "Yeni bir soru" : "Doğrulama sorusu"}
            </Badge>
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
              {submitting ? "Değerlendiriliyor..." : "Cevabı Gönder"}
            </Button>
            <button
              onClick={() => {
                goSlide(0);
                goStage("learn");
              }}
              className="mx-auto flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-primary"
            >
              <ListChecks className="h-4 w-4" /> Adımlara geri dön
            </button>
          </CardContent>
        </Card>
      )}

      {/* 3a) Doğru */}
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

      {/* 3b) Yanlış → video teklifi */}
      {stage === "wrong" && result && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="space-y-4 pt-6 text-center">
            <XCircle className="mx-auto h-12 w-12 text-red-500" aria-hidden />
            <h2 className="text-xl font-extrabold text-red-800">Bu sefer olmadı, ama sorun değil!</h2>
            <Feedback text={result.feedback} source={result.feedbackSource} tone="error" />

            <div className="mx-auto max-w-xl space-y-3 rounded-lg border border-red-200 bg-white p-4">
              {videoAvailable ? (
                <>
                  <p className="font-bold text-slate-900">Konuyu anlatan kısa videoyu izlemek ister misin?</p>
                  <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
                    <Button size="lg" onClick={() => goStage("video")}>
                      <PlayCircle /> Evet, videoyu izle
                    </Button>
                    <Button size="lg" variant="outline" onClick={() => goStage("question")}>
                      <RotateCcw /> Hayır, tekrar dene
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <p className="font-bold text-slate-900">Adımlara bir kez daha göz atmak ister misin?</p>
                  <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
                    <Button
                      size="lg"
                      onClick={() => {
                        goSlide(0);
                        goStage("learn");
                      }}
                    >
                      <BookOpen /> Evet, adımlara bak
                    </Button>
                    <Button size="lg" variant="outline" onClick={() => goStage("question")}>
                      <RotateCcw /> Hayır, tekrar dene
                    </Button>
                  </div>
                </>
              )}
              <p className="text-xs text-slate-500">Tekrar denediğinde farklı bir soru gelecek.</p>
            </div>

            {videoAvailable && (
              <button
                onClick={() => {
                  goSlide(0);
                  goStage("learn");
                }}
                className="mx-auto flex items-center gap-1 text-sm font-semibold text-red-800 hover:underline"
              >
                <ListChecks className="h-4 w-4" /> Adımlara tekrar bak
              </button>
            )}
          </CardContent>
        </Card>
      )}

      {/* 4) Video */}
      {stage === "video" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <PlayCircle className="h-5 w-5 text-primary" /> Konu anlatımı
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <VideoPlayer ref={videoRef} url={m.video_url} title={m.title} />
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
              <Button
                variant="outline"
                onClick={() => {
                  goSlide(0);
                  goStage("learn");
                }}
              >
                <ListChecks /> Adımlara bak
              </Button>
              <Button size="lg" onClick={() => goStage("question")}>
                <HelpCircle /> İzledim, soruya geç
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/** Üstte nerede olduğunu gösteren küçük aşama çubuğu: Öğren → Soru → Sonuç */
function PhaseBar({ stage }: { stage: Stage }) {
  const phase = stage === "learn" ? 0 : stage === "question" || stage === "video" ? 1 : 2;
  const items = ["Öğren", "Soru", "Sonuç"];
  return (
    <ol className="mt-3 flex items-center gap-2 text-xs font-bold sm:text-sm">
      {items.map((label, i) => (
        <li key={label} className="flex items-center gap-2">
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1",
              i === phase ? "bg-primary text-white" : i < phase ? "bg-primary-100 text-primary" : "bg-slate-100 text-slate-400"
            )}
          >
            {i < phase ? <CheckCircle2 className="h-3.5 w-3.5" /> : <span>{i + 1}</span>}
            {label}
          </span>
          {i < items.length - 1 && <span className="h-px w-4 bg-slate-300 sm:w-8" aria-hidden />}
        </li>
      ))}
    </ol>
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
