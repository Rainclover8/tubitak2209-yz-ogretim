// Kullanım: npm run db:reset
// Tüm verileri siler ve örnek verileri yeniden yükler.
// Dosyayı silmek yerine tabloları yerinde boşaltır: uygulama çalışırken
// çalıştırılsa bile sunucu aynı dosyayı kullanmaya devam eder (veri kaybı olmaz).
import { getDb } from "../lib/db";
import { seedDatabase } from "./seed-data";

const TABLES = ["prompt_exercises", "student_progress", "posttest_results", "pretest_results", "questions", "modules", "users"];

const db = getDb({ skipAutoSeed: true });
db.transaction(() => {
  for (const t of TABLES) db.prepare(`DELETE FROM ${t}`).run();
  db.prepare(`DELETE FROM sqlite_sequence WHERE name IN (${TABLES.map(() => "?").join(",")})`).run(...TABLES);
})();
seedDatabase(db, { verbose: true });
db.pragma("wal_checkpoint(TRUNCATE)");
console.log("✓ Veritabanı sıfırlandı: data/app.db");
