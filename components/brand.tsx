import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export const SUPPORT_EMAIL = "barancicek.dev@gmail.com";

/** SUBÜ logosu (beyaz zemin üzerinde). */
export function SubuLogo({ className, full = false }: { className?: string; full?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={full ? "/subu-logo.svg" : "/subu-mark.svg"}
      alt="Sakarya Uygulamalı Bilimler Üniversitesi logosu"
      className={cn("object-contain", className)}
    />
  );
}

/** Sayfa altı: destek ve geri bildirim e-postası. */
export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("border-t border-slate-200 bg-white/70 py-5 text-sm text-slate-500", className)}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center sm:flex-row sm:text-left">
        <span>SUBÜ Hendek MYO · YZ Destekli Uyarlanabilir Öğretim · TÜBİTAK 2209-A öğrenci projesi</span>
        <a
          href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Destek / Geri bildirim")}`}
          className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
        >
          <Mail className="h-4 w-4" aria-hidden /> Destek ve geri bildirim: {SUPPORT_EMAIL}
        </a>
      </div>
    </footer>
  );
}
