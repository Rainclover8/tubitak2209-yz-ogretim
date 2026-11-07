"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MailOpen, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const SUPPORT_EMAIL = "barancicek.dev@gmail.com";

function draft(subject: string) {
  const page = typeof window !== "undefined" ? window.location.href : "";
  const body = `Merhaba,\n\n(Sorununuzu veya önerinizi buraya yazın.)\n\n—\nSayfa: ${page}\nTarayıcı: ${typeof navigator !== "undefined" ? navigator.userAgent : ""}\n`;
  return { subject, body };
}

/**
 * Destek e-postası: tıklayınca alıcı, konu ve gövdesi hazır doldurulmuş e-posta açılır.
 * Okul e-postası Google altyapısında olduğu için varsayılan Gmail yazma ekranıdır; e-posta uygulaması ve kopyalama da var.
 */
export function SupportEmail({
  subject = "Destek / Geri bildirim",
  label,
  className,
}: {
  subject?: string;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const gmail = () => {
    const d = draft(subject);
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SUPPORT_EMAIL)}&su=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
    window.open(url, "_blank", "noopener");
    setOpen(false);
  };
  const mailApp = () => {
    const d = draft(subject);
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
    setOpen(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* pano izni yoksa sessizce geç */
    }
  };

  return (
    <span ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn("inline-flex items-center gap-1.5 font-semibold text-primary hover:underline", className)}
      >
        <Mail className="h-4 w-4" aria-hidden /> {label ?? SUPPORT_EMAIL}
      </button>
      {open && (
        <span
          role="menu"
          className="absolute bottom-full right-0 z-40 mb-2 w-64 animate-fade-in rounded-xl border border-slate-200 bg-white p-1.5 text-left text-sm text-slate-700 shadow-xl sm:left-auto"
        >
          <span className="flex items-center justify-between px-2 py-1 text-xs font-semibold text-slate-500">
            Bize yaz
            <button type="button" onClick={() => setOpen(false)} aria-label="Kapat" className="rounded p-0.5 hover:bg-slate-100">
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
          <button type="button" role="menuitem" onClick={gmail} className="flex w-full items-center gap-2 rounded-lg px-2 py-2 hover:bg-primary-50">
            <Mail className="h-4 w-4 text-red-500" /> Gmail / okul e-postası ile yaz
          </button>
          <button type="button" role="menuitem" onClick={mailApp} className="flex w-full items-center gap-2 rounded-lg px-2 py-2 hover:bg-primary-50">
            <MailOpen className="h-4 w-4 text-primary" /> E-posta uygulamasıyla yaz
          </button>
          <button type="button" role="menuitem" onClick={copy} className="flex w-full items-center gap-2 rounded-lg px-2 py-2 hover:bg-primary-50">
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4 text-slate-500" />}
            {copied ? "Kopyalandı!" : "Adresi kopyala"}
          </button>
          <span className="block px-2 pb-1 pt-0.5 text-[11px] text-slate-400">Alıcı ve konu hazır gelir; sadece mesajını yaz.</span>
        </span>
      )}
    </span>
  );
}
