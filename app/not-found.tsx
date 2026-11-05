import Link from "next/link";
import { SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md space-y-4 rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <SearchX className="mx-auto h-12 w-12 text-slate-400" aria-hidden />
        <h1 className="text-xl font-bold text-slate-900">Sayfa bulunamadı</h1>
        <p className="text-slate-600">Aradığınız sayfa yok veya taşınmış olabilir.</p>
        <Link href="/" className={buttonVariants()}>
          Ana sayfaya dön
        </Link>
      </div>
    </div>
  );
}
