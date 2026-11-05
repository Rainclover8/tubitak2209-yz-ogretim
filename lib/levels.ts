// İstemci bileşenlerinde de kullanılabilir (veritabanı içe aktarmaz)
export type Level = "beginner" | "intermediate" | "advanced";

export const LEVEL_LABELS: Record<Level, string> = {
  beginner: "Başlangıç",
  intermediate: "Orta",
  advanced: "İleri",
};
