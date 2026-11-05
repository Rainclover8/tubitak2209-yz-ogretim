// Sayılar için Türkçe ünlü uyumuna uygun ek seçimi (ör. 5'ten, 6'dan, 12'ye, 9'a)
const ABLATIVE = ["dan", "den", "den", "ten", "ten", "ten", "dan", "den", "den", "dan"]; // 0-9 (sıfır..dokuz)
const DATIVE = ["a", "e", "ye", "e", "e", "e", "ya", "ye", "e", "a"];

function key(n: number) {
  n = Math.abs(Math.trunc(n));
  if (n === 0) return { kind: "digit" as const, d: 0 };
  if (n % 10 !== 0) return { kind: "digit" as const, d: n % 10 };
  if (n % 100 === 10) return { kind: "on" as const }; // on, yüz on...
  if (n % 100 === 0) return { kind: "yuz" as const }; // yüz
  return { kind: "tens" as const, t: (n % 100) / 10 };
}

// on→dan/a, yirmi→den/ye, otuz→dan/a, kırk→tan/a, elli→den/ye, altmış→tan/a, yetmiş→ten/e, seksen→den/e, doksan→dan/a, yüz→den/e
const TENS_ABL: Record<number, string> = { 2: "den", 3: "dan", 4: "tan", 5: "den", 6: "tan", 7: "ten", 8: "den", 9: "dan" };
const TENS_DAT: Record<number, string> = { 2: "ye", 3: "a", 4: "a", 5: "ye", 6: "a", 7: "e", 8: "e", 9: "a" };

export function fromSuffix(n: number) {
  const k = key(n);
  const s = k.kind === "digit" ? ABLATIVE[k.d] : k.kind === "on" ? "dan" : k.kind === "yuz" ? "den" : TENS_ABL[k.t];
  return `${n}'${s}`;
}

export function toSuffix(n: number) {
  const k = key(n);
  const s = k.kind === "digit" ? DATIVE[k.d] : k.kind === "on" ? "a" : k.kind === "yuz" ? "e" : TENS_DAT[k.t];
  return `${n}'${s}`;
}
