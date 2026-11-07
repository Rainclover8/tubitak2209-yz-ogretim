"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { SUPPORT_EMAIL } from "@/components/brand";

/** Beklenmeyen sunucu/sayfa hatalarında gösterilen Türkçe ekran. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md animate-fade-up space-y-4 rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <AlertTriangle className="mx-auto h-12 w-12 text-amber-500" aria-hidden />
        <h1 className="text-xl font-bold text-slate-900">Bir şeyler ters gitti</h1>
        <p className="text-slate-600">
          Sayfa yüklenirken bir hata oluştu. Lütfen tekrar deneyin; sorun devam ederse aşağıdaki adrese yazın.
        </p>
        {error.digest && <p className="text-xs text-slate-400">Hata kodu: {error.digest}</p>}
        <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Hata bildirimi " + (error.digest ?? ""))}`} className="block text-sm font-semibold text-primary hover:underline">
          {SUPPORT_EMAIL}
        </a>
        <div className="flex justify-center gap-2">
          <Button onClick={reset}>
            <RotateCcw /> Tekrar dene
          </Button>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Ana sayfa
          </Link>
        </div>
      </div>
    </div>
  );
}
