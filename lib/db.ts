import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { seedDatabase } from "../db/seed-data";

// Veritabanı dosyası proje içindeki data/ klasöründe durur — hiçbir veri dışarı gönderilmez.
const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "app.db");
const SCHEMA_PATH = path.join(process.cwd(), "db", "schema.sql");

const globalForDb = globalThis as unknown as { __db?: Database.Database };

export function getDb({ skipAutoSeed = false } = {}): Database.Database {
  if (globalForDb.__db) return globalForDb.__db;

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(fs.readFileSync(SCHEMA_PATH, "utf8"));

  // İlk çalıştırmada veritabanı boşsa örnek verileri otomatik yükle
  if (!skipAutoSeed) {
    const { c } = db.prepare("SELECT COUNT(*) AS c FROM users").get() as { c: number };
    if (c === 0) seedDatabase(db);
  }

  globalForDb.__db = db;
  return db;
}

export type { Level } from "./levels";
import type { Level } from "./levels";

export type UserRow = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: "student" | "teacher";
  created_at: string;
};

export type ModuleRow = {
  id: number;
  title: string;
  description: string;
  level: Level;
  order_index: number;
  video_url: string | null;
  content_text: string;
};

export type QuestionRow = {
  id: number;
  module_id: number;
  question_text: string;
  options_json: string;
  correct_answer: number;
  explanation: string;
};

export type ProgressRow = {
  id: number;
  user_id: number;
  module_id: number;
  is_completed: number;
  attempts: number;
  last_answer_correct: number | null;
  ai_feedback: string | null;
  completed_at: string | null;
};

export type PretestRow = {
  id: number;
  user_id: number;
  score: number;
  level: Level;
  answers_json: string;
  taken_at: string;
};

export type PosttestRow = {
  id: number;
  user_id: number;
  score: number;
  answers_json: string;
  taken_at: string;
};

export type PromptExerciseRow = {
  id: number;
  user_id: number;
  scenario: string | null;
  prompt_text: string;
  ai_analysis: string | null;
  ai_score: number | null;
  ai_feedback: string | null;
  submitted_at: string;
};
