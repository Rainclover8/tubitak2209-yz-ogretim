// supabase/seed.sql dosyasını scripts/content.ts içeriğinden üretir.
// Kullanım: npm run db:generate-seed
import { writeFileSync } from "node:fs";
import { MODULES } from "./content";

const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
const lines: string[] = [
  "-- OTOMATİK ÜRETİLDİ: scripts/content.ts → npm run db:generate-seed",
  "-- schema.sql çalıştırıldıktan sonra Supabase SQL Editor'da çalıştırın.",
  "-- Modüller zaten varsa hiçbir şey yapmaz (öğrenci ilerlemesi korunur).",
  "do $$",
  "declare m_id bigint;",
  "begin",
  "  if exists (select 1 from public.modules) then",
  "    raise notice 'Modüller zaten yüklü, atlandı.';",
  "    return;",
  "  end if;",
];
MODULES.forEach((m, i) => {
  lines.push(
    `  insert into public.modules (slug, title, description, level, order_index, video_url, content_text, steps) values (${q(m.slug)}, ${q(m.title)}, ${q(m.description)}, ${q(m.level)}, ${i + 1}, ${m.video_url ? q(m.video_url) : 'null'}, ${q(m.content_text)}, ${q(JSON.stringify(m.steps ?? []))}::jsonb) returning id into m_id;`
  );
  for (const x of m.questions) {
    lines.push(
      `  insert into public.questions (module_id, question_text, options_json, correct_answer, explanation) values (m_id, ${q(x.q)}, ${q(JSON.stringify(x.options))}::jsonb, ${x.correct}, ${q(x.explanation)});`
    );
  }
});
lines.push("end $$;", "");
writeFileSync(new URL("../supabase/seed.sql", import.meta.url), lines.join("\n"));
console.log(`✓ supabase/seed.sql: ${MODULES.length} modül, ${MODULES.reduce((a, m) => a + m.questions.length, 0)} soru`);
