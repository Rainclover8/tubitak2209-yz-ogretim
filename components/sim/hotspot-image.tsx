"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ExternalLink, Lock, MousePointerClick, RotateCw, X } from "lucide-react";
import type { Hotspot } from "@/lib/types";
import { SIM_SCREENS } from "@/components/sim/screens";
import { StepImage } from "@/components/module-steps";
import { cn } from "@/lib/utils";

/** Simülasyon penceresi: sekme şeridi ve adres çubuğu olan sahte bir tarayıcı. */
export function SimWindow({ start, onClose, standalone = false }: { start: string; onClose?: () => void; standalone?: boolean }) {
  const [current, setCurrent] = useState(start);
  const [history, setHistory] = useState<string[]>([]);
  const screen = SIM_SCREENS[current];

  useEffect(() => {
    setCurrent(start);
    setHistory([]);
  }, [start]);

  if (!screen) return null;
  const go = (id: string) => {
    if (!SIM_SCREENS[id] || id === current) return;
    setHistory((h) => [...h, current]);
    setCurrent(id);
  };
  const back = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((h) => h.slice(0, -1));
    setCurrent(prev);
  };

  return (
    <div className={cn("flex w-full flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl", !standalone && "max-h-[92vh] max-w-3xl")}>
      {/* sekme şeridi */}
      <div className="flex items-end gap-1 bg-slate-200 px-2 pt-2">
        <div className="flex min-w-0 max-w-[70%] items-center gap-2 rounded-t-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
          <span className="truncate">{screen.title}</span>
        </div>
        <div className="ml-auto flex items-center gap-1 pb-1">
          {!standalone && (
            <a
              href={`/sim/${current}`}
              target="_blank"
              rel="noopener"
              className="rounded p-1 text-slate-600 hover:bg-slate-300"
              title="Yeni sekmede aç"
              aria-label="Yeni sekmede aç"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {onClose && (
            <button onClick={onClose} className="rounded p-1 text-slate-600 hover:bg-slate-300" aria-label="Simülasyonu kapat">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      {/* adres çubuğu */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-2">
        <button onClick={back} disabled={!history.length} className="rounded px-1 text-slate-500 disabled:opacity-30" aria-label="Geri">←</button>
        <button onClick={() => setCurrent(current)} className="text-slate-400" aria-label="Yenile" tabIndex={-1}>
          <RotateCw className="h-3.5 w-3.5" />
        </button>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
          <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
          <span className="truncate">{screen.url}</span>
        </div>
      </div>
      <div className="bg-amber-100 px-3 py-1.5 text-center text-xs font-semibold text-amber-900">
        SİMÜLASYON — Burada yaptığın hiçbir şey gerçek sisteme gitmez. Gönül rahatlığıyla dene!
      </div>
      <div className="flex-1 overflow-y-auto" key={current}>
        {screen.render({ go })}
      </div>
    </div>
  );
}

/** İşaretli ekran görüntüsü: işaretli alanlara tıklanınca ilgili ekranın simülasyonu açılır. */
export function HotspotImage({ src, alt, hotspots }: { src: string; alt: string; hotspots: Hotspot[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const [visited, setVisited] = useState<number[]>([]);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setVisited([]);
    setOpen(null);
    setBroken(false);
  }, [src]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (broken) return <StepImage src={src} alt={alt} />;

  const openSpot = (i: number) => {
    setVisited((v) => (v.includes(i) ? v : [...v, i]));
    setOpen(hotspots[i].sim);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 rounded-lg bg-primary-50 px-3 py-2 text-sm text-primary-900">
        <MousePointerClick className="h-4 w-4 shrink-0" aria-hidden />
        <span>
          Görseldeki <b>yanıp sönen alanlara tıkla</b>; açılan pencerede gerçek ekranın benzerini dene.
        </span>
      </div>
      <div className="relative mx-auto w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="block h-auto w-full" onError={() => setBroken(true)} />
        {hotspots.map((h, i) => (
          <button
            key={i}
            type="button"
            onClick={() => openSpot(i)}
            style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%` }}
            className={cn(
              "absolute rounded-md border-2 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400",
              visited.includes(i)
                ? "border-emerald-500 bg-emerald-400/15 hover:bg-emerald-400/25"
                : "animate-pulse border-amber-400 bg-amber-300/20 hover:animate-none hover:bg-amber-300/35"
            )}
            aria-label={`${h.label} — simülasyonu aç`}
            title={h.label}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5" aria-label="Denenecek alanlar">
        {hotspots.map((h, i) => (
          <button
            key={i}
            type="button"
            onClick={() => openSpot(i)}
            className={cn(
              "flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold",
              visited.includes(i) ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-slate-300 bg-white text-slate-700"
            )}
          >
            {visited.includes(i) && <CheckCircle2 className="h-3.5 w-3.5" />}
            {h.label}
          </button>
        ))}
        <span className="self-center text-xs text-slate-500">
          {visited.length}/{hotspots.length} denendi
        </span>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Simülasyon"
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-2 pt-4 sm:p-4 sm:pt-10"
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        >
          <SimWindow start={open} onClose={() => setOpen(null)} />
        </div>
      )}
    </div>
  );
}
