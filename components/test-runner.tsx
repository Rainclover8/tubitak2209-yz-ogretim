"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, Progress } from "@/components/ui/misc";
import { cn } from "@/lib/utils";

export type PublicTestQuestion = { id: string; topic: string; question: string; options: string[] };

/**
 * Ön test ve son test için ortak çoktan seçmeli test bileşeni.
 * Cevaplar sunucuda puanlanır; doğru cevaplar istemciye hiç gelmez.
 */
export function TestRunner<TResult>({
  endpoint,
  questions,
  title,
  onComplete,
}: {
  endpoint: string;
  questions: PublicTestQuestion[];
  title: string;
  onComplete: (result: TResult) => void;
}) {
  const storageKey = `draft:${endpoint}`;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sayfa yenilenirse cevaplar kaybolmasın (yalnızca bu tarayıcıda, oturum boyunca)
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) setAnswers(JSON.parse(saved));
    } catch {}
  }, [storageKey]);
  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(answers));
    } catch {}
  }, [answers, storageKey]);

  const q = questions[index];
  const answeredCount = useMemo(() => questions.filter((x) => answers[x.id] !== undefined).length, [answers, questions]);
  const allAnswered = answeredCount === questions.length;
  const isLast = index === questions.length - 1;

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Bir hata oluştu.");
      try {
        sessionStorage.removeItem(storageKey);
      } catch {}
      onComplete(data as TResult);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Bir hata oluştu.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <div className="mb-2 flex items-center justify-between text-sm">
          <h1 className="text-xl font-extrabold text-primary sm:text-2xl">{title}</h1>
          <span className="font-semibold text-slate-500">
            {answeredCount}/{questions.length} yanıtlandı
          </span>
        </div>
        <Progress value={(answeredCount / questions.length) * 100} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-400">
              Soru {index + 1} / {questions.length}
            </span>
            <Badge className="bg-primary-50 text-primary">{q.topic}</Badge>
          </div>
          <CardTitle className="text-lg sm:text-xl">{q.question}</CardTitle>
        </CardHeader>
        <CardContent>
          <fieldset className="space-y-2.5">
            <legend className="sr-only">{q.question}</legend>
            {q.options.map((opt, i) => {
              const selected = answers[q.id] === i;
              return (
                <label
                  key={i}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-lg border-2 p-3.5 transition-colors",
                    selected ? "border-primary bg-primary-50" : "border-slate-200 hover:border-primary-200 hover:bg-slate-50"
                  )}
                >
                  <input
                    type="radio"
                    name={q.id}
                    className="sr-only"
                    checked={selected}
                    onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                  />
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold",
                      selected ? "border-primary bg-primary text-white" : "border-slate-300 text-slate-500"
                    )}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="pt-0.5">{opt}</span>
                </label>
              );
            })}
          </fieldset>
        </CardContent>
      </Card>

      {error && <Alert variant="error">{error}</Alert>}

      <div className="flex items-center justify-between gap-2">
        <Button variant="outline" onClick={() => setIndex((i) => i - 1)} disabled={index === 0}>
          <ArrowLeft /> Önceki
        </Button>
        {isLast ? (
          <Button onClick={submit} disabled={!allAnswered || submitting} variant="success">
            {submitting ? <Loader2 className="animate-spin" /> : <Send />}
            {submitting ? "Gönderiliyor..." : "Testi Bitir"}
          </Button>
        ) : (
          <Button onClick={() => setIndex((i) => i + 1)} disabled={answers[q.id] === undefined}>
            Sonraki <ArrowRight />
          </Button>
        )}
      </div>

      {/* Soru gezgini */}
      <div className="flex flex-wrap justify-center gap-1.5" aria-label="Sorular">
        {questions.map((x, i) => (
          <button
            key={x.id}
            onClick={() => setIndex(i)}
            aria-label={`Soru ${i + 1}`}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-md text-xs font-bold",
              i === index && "ring-2 ring-primary ring-offset-1",
              answers[x.id] !== undefined ? "bg-primary text-white" : "bg-slate-200 text-slate-600"
            )}
          >
            {answers[x.id] !== undefined && i !== index ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
          </button>
        ))}
      </div>
      {isLast && !allAnswered && (
        <p className="text-center text-sm text-amber-700">Testi bitirmek için tüm soruları yanıtlamalısınız.</p>
      )}
    </div>
  );
}
