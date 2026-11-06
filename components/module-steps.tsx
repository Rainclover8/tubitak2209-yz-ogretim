"use client";

import { useEffect, useState } from "react";
import { ImageOff, X, ZoomIn } from "lucide-react";

/** Adım görseli: tıklayınca tam ekran büyür; dosya yoksa "eklenecek" kutusu gösterir. */
export function StepImage({ src, alt }: { src: string; alt: string }) {
  const [missing, setMissing] = useState(false);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setMissing(false);
    setZoom(false);
  }, [src]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  if (missing) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500">
        <ImageOff className="h-5 w-5 shrink-0" aria-hidden />
        Ekran görüntüsü eklenecek
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setZoom(true)}
        className="group relative block w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50"
        aria-label={`${alt} — görseli büyüt`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="mx-auto max-h-[55vh] w-full object-contain" onError={() => setMissing(true)} />
        <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs text-white">
          <ZoomIn className="h-3.5 w-3.5" /> Büyüt
        </span>
      </button>
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3"
          onClick={() => setZoom(false)}
        >
          <button className="absolute right-3 top-3 rounded-full bg-white/90 p-2" aria-label="Kapat">
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-full max-w-full rounded-lg bg-white" />
        </div>
      )}
    </>
  );
}
