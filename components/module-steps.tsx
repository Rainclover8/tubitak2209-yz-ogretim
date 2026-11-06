"use client";

import { useState } from "react";
import { ImageOff, ZoomIn, X } from "lucide-react";
import type { ModuleStep } from "@/lib/types";

/** Modüldeki adım adım anlatım: numaralı adımlar + (varsa) ekran görüntüsü. Görsele tıklayınca büyür. */
export function ModuleSteps({ steps }: { steps: ModuleStep[] }) {
  const [zoom, setZoom] = useState<ModuleStep | null>(null);
  if (steps.length === 0) return null;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-4 text-lg font-bold text-slate-900">Adım adım</h2>
      <ol className="space-y-5">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-3 sm:gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-white">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1 space-y-2">
              <h3 className="font-bold leading-snug text-slate-900">{s.title}</h3>
              <p className="leading-relaxed text-slate-700">{s.text}</p>
              {s.image && <StepImage step={s} onZoom={() => setZoom(s)} />}
            </div>
          </li>
        ))}
      </ol>

      {zoom?.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3"
          onClick={() => setZoom(null)}
        >
          <button className="absolute right-3 top-3 rounded-full bg-white/90 p-2" aria-label="Kapat">
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={zoom.image} alt={zoom.title} className="max-h-full max-w-full rounded-lg bg-white" />
        </div>
      )}
    </section>
  );
}

function StepImage({ step, onZoom }: { step: ModuleStep; onZoom: () => void }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-3 text-xs text-slate-500">
        <ImageOff className="h-4 w-4 shrink-0" aria-hidden />
        Ekran görüntüsü eklenecek
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onZoom}
      className="group relative block w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-left"
      aria-label={`${step.title} — görseli büyüt`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={step.image}
        alt={step.title}
        loading="lazy"
        className="max-h-[420px] w-full object-contain"
        onError={() => setMissing(true)}
      />
      <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
        <ZoomIn className="h-3.5 w-3.5" /> Büyüt
      </span>
    </button>
  );
}
