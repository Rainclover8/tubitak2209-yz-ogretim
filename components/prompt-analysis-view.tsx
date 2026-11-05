import { Lightbulb, Sparkles, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

export type PromptAnalysisData = {
  netlik: number;
  baglam: number;
  amac: number;
  genel: number;
  guclu_yonler: string[];
  gelistirilebilir: string[];
  geri_bildirim: string;
  ornek_prompt?: string;
  model?: string;
};

function scoreColor(n: number) {
  if (n >= 8) return "bg-emerald-500";
  if (n >= 5) return "bg-amber-500";
  return "bg-red-500";
}

export function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="font-semibold text-slate-700">{label}</span>
        <span className="font-bold">{value}/10</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div className={cn("h-full rounded-full", scoreColor(value))} style={{ width: `${value * 10}%` }} />
      </div>
    </div>
  );
}

export function PromptAnalysisView({ a, compact = false }: { a: PromptAnalysisData; compact?: boolean }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex shrink-0 flex-col items-center justify-center">
          <div
            className={cn(
              "flex h-24 w-24 flex-col items-center justify-center rounded-full text-white shadow-inner",
              scoreColor(a.genel)
            )}
          >
            <span className="text-3xl font-extrabold leading-none">{a.genel}</span>
            <span className="text-xs font-semibold opacity-90">/ 10</span>
          </div>
          <span className="mt-1 text-xs font-bold uppercase text-slate-500">Genel puan</span>
        </div>
        <div className="flex-1 space-y-3">
          <ScoreBar label="Netlik" value={a.netlik} />
          <ScoreBar label="Bağlam" value={a.baglam} />
          <ScoreBar label="Amaç" value={a.amac} />
        </div>
      </div>

      <p className="rounded-lg bg-primary-50 p-4 leading-relaxed text-primary-900">{a.geri_bildirim}</p>

      <div className="grid gap-4 sm:grid-cols-2">
        {a.guclu_yonler.length > 0 && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <h4 className="mb-2 flex items-center gap-1.5 font-bold text-emerald-800">
              <ThumbsUp className="h-4 w-4" /> Ne iyi?
            </h4>
            <ul className="list-inside list-disc space-y-1 text-sm text-emerald-900">
              {a.guclu_yonler.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>
        )}
        {a.gelistirilebilir.length > 0 && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <h4 className="mb-2 flex items-center gap-1.5 font-bold text-amber-800">
              <Lightbulb className="h-4 w-4" /> Ne geliştirilebilir?
            </h4>
            <ul className="list-inside list-disc space-y-1 text-sm text-amber-900">
              {a.gelistirilebilir.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {!compact && a.ornek_prompt && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h4 className="mb-2 flex items-center gap-1.5 font-bold text-slate-800">
            <Sparkles className="h-4 w-4 text-primary" /> Geliştirilmiş örnek
          </h4>
          <p className="whitespace-pre-line text-sm italic leading-relaxed text-slate-700">{a.ornek_prompt}</p>
        </div>
      )}
      {a.model && <p className="text-right text-xs text-slate-400">Lokal model: {a.model}</p>}
    </div>
  );
}
