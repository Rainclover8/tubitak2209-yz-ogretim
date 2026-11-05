// Lokal Ollama istemcisi. Öğrenci verisi yalnızca bu bilgisayardaki Ollama'ya gönderilir.
// KVKK güvencesi: OLLAMA_URL yerel bir adres değilse istek hiç yapılmaz.

const OLLAMA_URL = (process.env.OLLAMA_URL || "http://127.0.0.1:11434").replace(/\/$/, "");
const PREFERRED_MODELS = ["llama3", "mistral"];

export class OllamaUnavailableError extends Error {
  constructor(message = "Yapay zekâ motoruna (Ollama) şu anda ulaşılamıyor.") {
    super(message);
    this.name = "OllamaUnavailableError";
  }
}

function assertLocalUrl() {
  const host = new URL(OLLAMA_URL).hostname;
  const local = ["localhost", "127.0.0.1", "::1", "[::1]"];
  if (!local.includes(host)) {
    throw new Error(`Güvenlik: OLLAMA_URL yalnızca yerel bir adres olabilir (şu an: ${host}).`);
  }
}

async function ollamaFetch(pathname: string, init: RequestInit = {}, timeoutMs = 60_000) {
  assertLocalUrl();
  try {
    const res = await fetch(`${OLLAMA_URL}${pathname}`, {
      ...init,
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });
    if (!res.ok) throw new OllamaUnavailableError(`Ollama hata döndürdü (HTTP ${res.status}).`);
    return res;
  } catch (err) {
    if (err instanceof OllamaUnavailableError) throw err;
    if (err instanceof Error && err.name === "TimeoutError") {
      throw new OllamaUnavailableError("Yapay zekâ yanıtı zaman aşımına uğradı. Lütfen tekrar deneyin.");
    }
    throw new OllamaUnavailableError();
  }
}

let cachedModel: { name: string; at: number } | null = null;

/** Yüklü modeller arasından llama3 veya mistral'i seçer (OLLAMA_MODEL ile sabitlenebilir). */
export async function resolveModel(): Promise<string> {
  if (process.env.OLLAMA_MODEL) return process.env.OLLAMA_MODEL;
  if (cachedModel && Date.now() - cachedModel.at < 5 * 60_000) return cachedModel.name;

  const res = await ollamaFetch("/api/tags", { method: "GET" }, 5_000);
  const data = (await res.json()) as { models?: { name: string }[] };
  const names = (data.models ?? []).map((m) => m.name);
  if (names.length === 0) {
    throw new OllamaUnavailableError("Ollama çalışıyor fakat yüklü model yok. 'ollama pull llama3' komutunu çalıştırın.");
  }
  const chosen =
    PREFERRED_MODELS.map((p) => names.find((n) => n.startsWith(p))).find(Boolean) ?? names[0];
  cachedModel = { name: chosen!, at: Date.now() };
  return chosen!;
}

async function chat(system: string, user: string, { json = false, timeoutMs = 90_000 } = {}) {
  const model = await resolveModel();
  const res = await ollamaFetch(
    "/api/chat",
    {
      method: "POST",
      body: JSON.stringify({
        model,
        stream: false,
        ...(json ? { format: "json" } : {}),
        options: { temperature: 0.3 },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    },
    timeoutMs
  );
  const data = (await res.json()) as { message?: { content?: string } };
  return { model, content: data.message?.content?.trim() ?? "" };
}

// ---------------------------------------------------------------------------
// Prompt analizi
// ---------------------------------------------------------------------------

export const PROMPT_ANALYSIS_SYSTEM = `Sen bir eğitim asistanısın. Öğrencinin yazdığı AI promptunu değerlendir. Netlik, bağlam ve amacı 1-10 arası puanla. Türkçe, yapıcı ve teşvik edici geri bildirim ver.

Değerlendirme ölçütleri:
- netlik: İstek açık ve anlaşılır mı? Belirsiz ifadeler var mı?
- baglam: Kim olduğu, durum, hedef kitle gibi arka plan bilgisi verilmiş mi?
- amac: Ne istendiği ve beklenen çıktının biçimi (uzunluk, format, ton) belli mi?
- genel: Promptun bütün olarak etkinliği.

Öğrenci Hendek Meslek Yüksekokulu öğrencisidir; dilin sade ve cesaretlendirici olsun.

YALNIZCA aşağıdaki JSON biçiminde yanıt ver, başka hiçbir metin yazma:
{
  "netlik": <1-10 tam sayı>,
  "baglam": <1-10 tam sayı>,
  "amac": <1-10 tam sayı>,
  "genel": <1-10 tam sayı>,
  "guclu_yonler": ["<kısa madde>", "..."],
  "gelistirilebilir": ["<kısa madde>", "..."],
  "geri_bildirim": "<2-4 cümlelik Türkçe, teşvik edici genel geri bildirim>",
  "ornek_prompt": "<öğrencinin promptunun geliştirilmiş bir örneği>"
}`;

export type PromptAnalysis = {
  netlik: number;
  baglam: number;
  amac: number;
  genel: number;
  guclu_yonler: string[];
  gelistirilebilir: string[];
  geri_bildirim: string;
  ornek_prompt: string;
  model: string;
};

const clampScore = (v: unknown) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(10, Math.max(1, n)) : 5;
};
const toList = (v: unknown) =>
  (Array.isArray(v) ? v : typeof v === "string" ? [v] : []).map(String).filter(Boolean).slice(0, 5);

function extractJson(text: string): Record<string, unknown> {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("Model geçerli JSON döndürmedi.");
  }
}

export async function analyzePrompt(scenario: string, promptText: string): Promise<PromptAnalysis> {
  const userMsg = `Senaryo (öğrenciye verilen görev): ${scenario}\n\nÖğrencinin yazdığı prompt:\n"""\n${promptText}\n"""`;

  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    const { model, content } = await chat(PROMPT_ANALYSIS_SYSTEM, userMsg, { json: true });
    try {
      const raw = extractJson(content);
      const netlik = clampScore(raw.netlik);
      const baglam = clampScore(raw.baglam);
      const amac = clampScore(raw.amac);
      return {
        netlik,
        baglam,
        amac,
        genel: raw.genel != null ? clampScore(raw.genel) : clampScore((netlik + baglam + amac) / 3),
        guclu_yonler: toList(raw.guclu_yonler),
        gelistirilebilir: toList(raw.gelistirilebilir),
        geri_bildirim: String(raw.geri_bildirim ?? "").trim() || "Promptunu değerlendirdim; aşağıdaki puanlara göz at.",
        ornek_prompt: String(raw.ornek_prompt ?? "").trim(),
        model,
      };
    } catch (err) {
      lastErr = err; // bir kez daha dene
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error("Analiz başarısız.");
}

// ---------------------------------------------------------------------------
// Modül doğrulama sorusu geri bildirimi
// ---------------------------------------------------------------------------

export async function answerFeedback(input: {
  moduleTitle: string;
  question: string;
  options: string[];
  given: number;
  correct: number;
  isCorrect: boolean;
  explanation: string;
}): Promise<{ text: string; source: "ai" | "fallback" }> {
  const system =
    "Sen Hendek MYO öğrencilerine dijital okuryazarlık öğreten sabırlı ve teşvik edici bir eğitim asistanısın. " +
    "Türkçe, en fazla 3 cümle, sade bir dille yaz. Doğru cevabı verdiyse tebrik et ve konuyu kısaca pekiştir. " +
    "Yanlış verdiyse moral bozmadan neden yanlış olduğunu ve doğru düşünme yolunu açıkla; doğru şıkkı doğrudan söyleme, ipucu ver.";
  const user = `Modül: ${input.moduleTitle}
Soru: ${input.question}
Şıklar: ${input.options.map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`).join(" | ")}
Öğrencinin cevabı: ${String.fromCharCode(65 + input.given)}) ${input.options[input.given] ?? "-"}
Sonuç: ${input.isCorrect ? "DOĞRU" : "YANLIŞ"}
Öğretmen açıklaması: ${input.explanation}`;

  try {
    const { content } = await chat(system, user, { timeoutMs: 45_000 });
    if (content) return { text: content, source: "ai" };
  } catch {
    // Ollama kapalıysa öğrencinin akışı bozulmasın — hazır açıklamaya düş.
  }
  return {
    text: input.isCorrect
      ? `Harika! ${input.explanation}`
      : `Bu sefer olmadı ama sorun değil. İpucu: ${input.explanation}`,
    source: "fallback",
  };
}
