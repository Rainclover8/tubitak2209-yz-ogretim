import type { Level } from "./levels";
export type { Level };

export type Role = "student" | "teacher" | "admin";

export type Profile = {
  id: string;
  full_name: string;
  email: string;
  role: Role;
  kvkk_consent_at: string;
  created_at: string;
};

/** Görsel üzerindeki tıklanabilir alan: konum/boyut görselin yüzdesi; sim = components/sim/screens.tsx'deki ekran kimliği. */
export type Hotspot = { x: number; y: number; w: number; h: number; label: string; sim: string };
export type ModuleStep = { title: string; text: string; image?: string; hotspots?: Hotspot[] };

export type ModuleRow = {
  id: number;
  slug: string | null;
  steps: ModuleStep[] | null;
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
  options_json: string[];
  correct_answer: number;
  explanation: string;
};

export type ProgressRow = {
  user_id: string;
  module_id: number;
  is_completed: boolean;
  attempts: number;
  last_answer_correct: boolean | null;
  ai_feedback: string | null;
  completed_at: string | null;
};

export type TopicBreakdown = Record<string, { correct: number; total: number }>;

export type PretestRow = {
  user_id: string;
  score: number;
  level: Level;
  answers_json: { answers: Record<string, number>; byTopic: TopicBreakdown };
  taken_at: string;
};

export type PosttestRow = {
  user_id: string;
  score: number;
  answers_json: { answers: Record<string, number>; byTopic: TopicBreakdown };
  taken_at: string;
};

export type PromptExerciseRow = {
  id: number;
  user_id: string;
  scenario: string | null;
  prompt_text: string;
  ai_analysis: import("@/components/prompt-analysis-view").PromptAnalysisData | null;
  ai_score: number | null;
  ai_feedback: string | null;
  submitted_at: string;
};
