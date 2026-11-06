// scripts/content.ts içeriğini Supabase'e uygular (modülleri slug'a göre günceller/ekler,
// sorularını yeniler, sırayı düzeltir). Öğrenci ilerlemesi korunur.
// Önce supabase/migrations/002_module_steps.sql çalıştırılmış olmalı.
// Kullanım: npm run db:sync-content   (.env.local içindeki anahtarları kullanır)
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { MODULES } from "./content";

for (const line of readFileSync(new URL("../.env.local", import.meta.url), "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2];
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error(".env.local içinde NEXT_PUBLIC_SUPABASE_URL ve SUPABASE_SERVICE_ROLE_KEY gerekli.");
const db = createClient(url, key, { auth: { persistSession: false } });

async function main() {
  const probe = await db.from("modules").select("slug, steps").limit(1);
  if (probe.error) {
    throw new Error(
      `Modül tablosunda 'slug'/'steps' sütunu yok. Önce Supabase SQL Editor'da supabase/migrations/002_module_steps.sql dosyasını çalıştırın. (${probe.error.message})`
    );
  }

  // Sıra çakışmasını önlemek için önce mevcut sıraları geçici olarak kaydır
  const { data: existing } = await db.from("modules").select("id, slug, order_index");
  for (const row of existing ?? []) await db.from("modules").update({ order_index: 1000 + row.order_index }).eq("id", row.id);

  for (const [i, m] of MODULES.entries()) {
    const fields = {
      slug: m.slug,
      title: m.title,
      description: m.description,
      level: m.level,
      order_index: i + 1,
      video_url: m.video_url,
      content_text: m.content_text,
      steps: m.steps ?? [],
    };
    const found = (existing ?? []).find((r) => r.slug === m.slug);
    let id: number;
    if (found) {
      const { error } = await db.from("modules").update(fields).eq("id", found.id);
      if (error) throw new Error(`${m.slug}: ${error.message}`);
      id = found.id;
    } else {
      const { data, error } = await db.from("modules").insert(fields).select("id").single();
      if (error) throw new Error(`${m.slug}: ${error.message}`);
      id = data.id;
    }
    // Sorular: mevcutları sil, içerikteki soruları ekle (ilerleme modüle bağlı olduğu için korunur)
    await db.from("questions").delete().eq("module_id", id);
    const { error: qErr } = await db.from("questions").insert(
      m.questions.map((q) => ({
        module_id: id,
        question_text: q.q,
        options_json: q.options,
        correct_answer: q.correct,
        explanation: q.explanation,
      }))
    );
    if (qErr) throw new Error(`${m.slug} soruları: ${qErr.message}`);
    console.log(`✓ ${i + 1}. ${m.title} ${found ? "(güncellendi)" : "(eklendi)"} — ${m.steps?.length ?? 0} adım, ${m.questions.length} soru`);
  }

  const unknown = (existing ?? []).filter((r) => !MODULES.some((m) => m.slug === r.slug));
  for (const r of unknown) console.warn(`! İçerikte olmayan modül bırakıldı (id ${r.id}, slug ${r.slug}). Gerekirse Table Editor'dan silin.`);
}

main().catch((e) => {
  console.error("✗", e.message);
  process.exit(1);
});
