-- YZ Destekli Uyarlanabilir Öğretim Sistemi — SQLite şeması
-- Tüm veriler lokal olarak data/app.db dosyasında tutulur (KVKK).

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT    NOT NULL,
  email         TEXT    NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT    NOT NULL,
  role          TEXT    NOT NULL CHECK (role IN ('student', 'teacher')),
  created_at    TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE TABLE IF NOT EXISTS pretest_results (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  score        INTEGER NOT NULL,
  level        TEXT    NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  answers_json TEXT    NOT NULL,
  taken_at     TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE TABLE IF NOT EXISTS posttest_results (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  score        INTEGER NOT NULL,
  answers_json TEXT    NOT NULL,
  taken_at     TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE TABLE IF NOT EXISTS modules (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  title        TEXT    NOT NULL,
  description  TEXT    NOT NULL,
  level        TEXT    NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  order_index  INTEGER NOT NULL,
  video_url    TEXT,
  content_text TEXT    NOT NULL
);

CREATE TABLE IF NOT EXISTS questions (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  module_id      INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  question_text  TEXT    NOT NULL,
  options_json   TEXT    NOT NULL,   -- ["A şıkkı", "B şıkkı", ...]
  correct_answer INTEGER NOT NULL,   -- doğru şıkkın 0 tabanlı indeksi
  explanation    TEXT    NOT NULL
);

CREATE TABLE IF NOT EXISTS student_progress (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id             INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id           INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  is_completed        INTEGER NOT NULL DEFAULT 0,
  attempts            INTEGER NOT NULL DEFAULT 0,
  last_answer_correct INTEGER,
  ai_feedback         TEXT,
  completed_at        TEXT,
  UNIQUE (user_id, module_id)
);

CREATE TABLE IF NOT EXISTS prompt_exercises (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scenario     TEXT,
  prompt_text  TEXT    NOT NULL,
  ai_analysis  TEXT,                 -- JSON: { netlik, baglam, amac, guclu_yonler, gelistirilebilir, model }
  ai_score     INTEGER CHECK (ai_score BETWEEN 1 AND 10),
  ai_feedback  TEXT,
  submitted_at TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE INDEX IF NOT EXISTS idx_progress_user ON student_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_questions_module ON questions(module_id);
CREATE INDEX IF NOT EXISTS idx_prompt_user ON prompt_exercises(user_id);
