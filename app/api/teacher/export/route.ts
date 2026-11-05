import { apiUser } from "@/lib/auth";
import { unauthorized } from "@/lib/api";
import { LEVEL_LABELS } from "@/lib/learning";
import { getStudentStats } from "@/lib/stats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const cell = (v: unknown) => {
  const s = v == null ? "" : String(v);
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/**
 * Öğrenci sonuçlarını CSV olarak indirir. Dosya yalnızca tarayıcıya (lokal) gönderilir.
 * Türkçe Excel uyumu için ';' ayırıcı ve UTF-8 BOM kullanılır.
 */
export async function GET() {
  const user = await apiUser("teacher");
  if (!user) return unauthorized();

  const header = [
    "Ad Soyad",
    "E-posta",
    "Seviye",
    "Ön Test",
    "Son Test",
    "Fark",
    "Tamamlanan Modül",
    "Toplam Modül",
    "Toplam Deneme",
    "Prompt Sayısı",
    "Ort. Prompt Puanı",
  ];
  const rows = getStudentStats().map((s) => [
    s.name,
    s.email,
    s.level ? LEVEL_LABELS[s.level] : "",
    s.pretestScore ?? "",
    s.posttestScore ?? "",
    s.pretestScore != null && s.posttestScore != null ? s.posttestScore - s.pretestScore : "",
    s.completedModules,
    s.totalModules,
    s.totalAttempts,
    s.promptCount,
    s.avgPromptScore != null ? String(s.avgPromptScore).replace(".", ",") : "",
  ]);

  const csv = "﻿" + [header, ...rows].map((r) => r.map(cell).join(";")).join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ogrenci-sonuclari-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
