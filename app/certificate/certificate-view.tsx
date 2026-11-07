"use client";

import Link from "next/link";
import { ArrowLeft, Award, Download } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { SubuLogo } from "@/components/brand";

type Props = {
  name: string;
  pre: number;
  post: number;
  total: number;
  modules: number;
  bestPrompt: number | null;
  date: string;
  certNo: string;
};

/** Yazdırılabilir başarı belgesi. "PDF olarak indir" tarayıcının yazdır → PDF olarak kaydet özelliğini açar. */
export function CertificateView({ name, pre, post, total, modules, bestPrompt, date, certNo }: Props) {
  const gain = post - pre;
  const download = () => {
    const prev = document.title;
    document.title = `Basari-Belgesi-${name.replace(/\s+/g, "-")}`; // PDF dosya adı
    window.print();
    setTimeout(() => (document.title = prev), 500);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-6 print:bg-white print:py-0">
      <style>{`@page { size: A4 landscape; margin: 0; } @media print { html, body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`}</style>

      <div className="mx-auto mb-4 flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 print:hidden">
        <Link href="/posttest" className={buttonVariants({ variant: "outline" })}>
          <ArrowLeft /> Sonuçlara dön
        </Link>
        <Button size="lg" onClick={download}>
          <Download /> PDF olarak indir
        </Button>
      </div>
      <p className="mx-auto mb-4 max-w-5xl px-4 text-sm text-slate-500 print:hidden">
        Açılan pencerede hedef olarak <b>&quot;PDF olarak kaydet&quot;</b> seç. Telefonda: Paylaş → Yazdır → PDF.
      </p>

      {/* Belge: ekranda yatay sayfa oranında, yazdırırken tam A4 yatay */}
      <div className="mx-auto max-w-5xl px-4 print:max-w-none print:px-0">
        <div className="relative aspect-[297/210] w-full animate-fade-up overflow-hidden bg-white shadow-xl print:h-[210mm] print:w-[297mm] print:aspect-auto print:shadow-none">
          <div className="absolute inset-[3%] rounded-sm border-[6px] border-double border-primary-800" />
          <div className="absolute inset-[5%] border border-amber-400/70" />

          <div className="relative flex h-full flex-col items-center justify-between px-[9%] py-[6.5%] text-center">
            <div className="flex flex-col items-center gap-[0.6em] text-[clamp(8px,1.4vw,15px)] print:text-[15px]">
              <SubuLogo full className="h-[7.5em] w-[7.5em]" />
              <p className="font-bold tracking-wide text-slate-600">HENDEK MESLEK YÜKSEKOKULU</p>
            </div>

            <div className="space-y-[0.5em] text-[clamp(9px,1.6vw,17px)] print:text-[17px]">
              <p className="flex items-center justify-center gap-2 text-[2.6em] font-black tracking-[0.12em] text-primary-800">
                <Award className="h-[0.9em] w-[0.9em] text-amber-500" aria-hidden /> BAŞARI BELGESİ
              </p>
              <p className="text-slate-500">Bu belge</p>
              <p className="font-serif text-[2.4em] font-bold italic text-slate-900">{name}</p>
              <p className="mx-auto max-w-[85%] leading-relaxed text-slate-700">
                adlı öğrencinin <b>YZ Destekli Uyarlanabilir Öğretim</b> programında dijital ve yapay zekâ okuryazarlığı
                modüllerini ve son testi başarıyla tamamladığını gösterir.
              </p>
            </div>

            <div className="grid w-full max-w-[80%] grid-cols-4 gap-[1em] text-[clamp(8px,1.3vw,14px)] print:text-[14px]">
              {[
                ["Ön Test", `${pre}/${total}`],
                ["Son Test", `${post}/${total}`],
                ["Gelişim", gain > 0 ? `+${gain}` : String(gain)],
                bestPrompt != null ? ["En İyi Prompt", `${bestPrompt}/10`] : ["Modül", String(modules)],
              ].map(([l, v]) => (
                <div key={l} className="rounded-lg border border-primary-100 bg-primary-50/60 px-2 py-[0.6em]">
                  <p className="text-[2em] font-black text-primary-800">{v}</p>
                  <p className="font-semibold text-slate-600">{l}</p>
                </div>
              ))}
            </div>

            <div className="flex w-full items-end justify-between text-left text-[clamp(7px,1.1vw,12px)] text-slate-500 print:text-[12px]">
              <div>
                <p className="font-semibold text-slate-700">{date}</p>
                <p>Tamamlanan modül: {modules}</p>
              </div>
              <p className="max-w-[45%] text-center text-[0.9em] leading-snug">
                TÜBİTAK 2209-A öğrenci araştırma projesi kapsamında verilmiştir; resmî diploma veya sertifika niteliği taşımaz.
              </p>
              <div className="text-right">
                <p className="font-semibold text-slate-700">Belge No</p>
                <p className="font-mono">{certNo}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
