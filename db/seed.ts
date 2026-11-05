// Kullanım: npm run db:seed   (sıfırdan kurmak için: npm run db:reset)
import { getDb } from "../lib/db";
import { seedDatabase } from "./seed-data";

const db = getDb({ skipAutoSeed: true });
seedDatabase(db, { verbose: true });
console.log("✓ Veritabanı: data/app.db");
