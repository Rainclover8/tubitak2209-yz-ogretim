import { SubuLogo } from "@/components/brand";

/** Sayfa geçişlerinde gösterilen yükleme ekranı. */
export default function Loading() {
  return (
    <div className="flex min-h-[70vh] animate-fade-in flex-col items-center justify-center gap-5 px-4" role="status" aria-live="polite">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary-200 opacity-60" />
        <span className="absolute inset-0 rounded-full border-4 border-primary-100 border-t-primary animate-spin" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white p-2 shadow">
          <SubuLogo className="h-full w-full" />
        </span>
      </div>
      <div className="h-1.5 w-48 overflow-hidden rounded-full bg-primary-100">
        <div className="h-full w-1/3 animate-bar-slide rounded-full bg-primary" />
      </div>
      <p className="text-sm font-semibold text-slate-500">Yükleniyor…</p>
    </div>
  );
}
