"use client";

import { useState } from "react";
import { Bot, History, Loader2, Send, Shuffle, Target } from "lucide-react";
import { PromptAnalysisView, type PromptAnalysisData } from "@/components/prompt-analysis-view";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, Label, Textarea } from "@/components/ui/misc";
import { cn, formatDate } from "@/lib/utils";

export type HistoryItem = {
  id: number;
  scenario: string | null;
  prompt_text: string;
  ai_score: number | null;
  submitted_at: string;
  analysis: PromptAnalysisData | null;
};

export function PromptExerciseClient({ scenarios, history: initialHistory }: { scenarios: string[]; history: HistoryItem[] }) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<PromptAnalysisData | null>(null);
  const [history, setHistory] = useState(initialHistory);
  const [openId, setOpenId] = useState<number | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const res = await fetch("/api/ai/analyze-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenarioIndex, prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Bir hata oluştu.");
      setAnalysis(data.analysis);
      setHistory((h) => [
        {
          id: data.id,
          scenario: scenarios[scenarioIndex],
          prompt_text: prompt,
          ai_score: data.analysis.genel,
          submitted_at: new Date().toISOString(),
          analysis: data.analysis,
        },
        ...h,
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  function nextScenario() {
    setScenarioIndex((i) => (i + 1) % scenarios.length);
    setAnalysis(null);
    setPrompt("");
    setError(null);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Prompt Yazma Alıştırması</h1>
        <p className="mt-1 text-slate-600">
          Senaryoyu oku, yapay zekâya vereceğin promptu yaz. Lokal yapay zekâ promptunu netlik, bağlam ve amaç açısından
          değerlendirecek.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <Badge className="bg-primary-50 text-primary">
              <Target className="h-3.5 w-3.5" /> Senaryo {scenarioIndex + 1}/{scenarios.length}
            </Badge>
            <Button variant="ghost" size="sm" onClick={nextScenario} disabled={loading}>
              <Shuffle /> Başka senaryo
            </Button>
          </div>
          <CardTitle className="text-lg leading-snug">{scenarios[scenarioIndex]}</CardTitle>
          <CardDescription>
            İpucu: Rol, bağlam, net bir görev ve istediğin format (uzunluk, ton, madde sayısı) iyi bir promptun
            bileşenleridir. Gerçek kişisel bilgilerini (T.C. no, telefon vb.) yazma.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-3">
            <Label htmlFor="prompt">Senin promptun</Label>
            <Textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Örn: Sen deneyimli bir akademik danışmansın. Ben MYO 1. sınıf öğrencisiyim..."
              maxLength={3000}
              disabled={loading}
              required
            />
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{prompt.length}/3000</span>
            </div>
            {error && <Alert variant="error">{error}</Alert>}
            <Button type="submit" size="lg" className="w-full" disabled={loading || prompt.trim().length < 10}>
              {loading ? <Loader2 className="animate-spin" /> : <Send />}
              {loading ? "Yapay zekâ promptunu inceliyor... (biraz sürebilir)" : "Gönder ve Değerlendir"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {analysis && (
        <Card className="border-primary-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" /> Yapay Zekâ Değerlendirmesi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PromptAnalysisView a={analysis} />
            <div className="mt-5 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => setAnalysis(null)}>
                Promptu geliştirip tekrar gönder
              </Button>
              <Button variant="outline" onClick={nextScenario}>
                Yeni senaryo
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="h-5 w-5 text-slate-500" /> Geçmiş denemelerin
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {history.map((h) => (
              <div key={h.id} className="rounded-lg border border-slate-200">
                <button
                  className="flex w-full items-center gap-3 p-3 text-left hover:bg-slate-50"
                  onClick={() => setOpenId(openId === h.id ? null : h.id)}
                  aria-expanded={openId === h.id}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white",
                      (h.ai_score ?? 0) >= 8 ? "bg-emerald-500" : (h.ai_score ?? 0) >= 5 ? "bg-amber-500" : "bg-red-500"
                    )}
                  >
                    {h.ai_score ?? "-"}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{h.prompt_text}</span>
                    <span className="block text-xs text-slate-500">{formatDate(h.submitted_at)}</span>
                  </span>
                </button>
                {openId === h.id && h.analysis && (
                  <div className="border-t border-slate-200 p-4">
                    {h.scenario && <p className="mb-3 text-sm text-slate-500">Senaryo: {h.scenario}</p>}
                    <PromptAnalysisView a={h.analysis} compact />
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
