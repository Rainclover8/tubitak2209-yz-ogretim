import Link from "next/link";
import { Compass, Home, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SUPPORT_EMAIL, SubuLogo } from "@/components/brand";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-100 px-4">
      <div className="w-full max-w-lg animate-fade-up space-y-5 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-primary-50" />
          <Compass className="absolute h-28 w-28 animate-[spin_12s_linear_infinite] text-primary-100" aria-hidden />
          <span className="relative h-14 w-14 animate-float rounded-xl bg-white p-1.5 shadow">
            <SubuLogo className="h-full w-full" />
          </span>
        </div>
        <p className="bg-gradient-to-r from-primary to-sky-500 bg-clip-text text-6xl font-black text-transparent">404</p>
        <h1 className="text-xl font-bold text-slate-900">Bu sayfayı bulamadık</h1>
        <p className="text-slate-600">
          Adres yanlış yazılmış ya da sayfa taşınmış olabilir. Merak etme, kaybolmadın; aşağıdan devam edebilirsin.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/" className={buttonVariants()}>
            <Home /> Ana sayfaya dön
          </Link>
          <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Kırık bağlantı bildirimi")}`} className={buttonVariants({ variant: "outline" })}>
            <Mail /> Sorunu bildir
          </a>
        </div>
        <p className="text-xs text-slate-400">Destek: {SUPPORT_EMAIL}</p>
      </div>
    </div>
  );
}
