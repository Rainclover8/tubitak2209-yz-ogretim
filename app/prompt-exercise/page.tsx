import { PageShell } from "@/components/app-header";
import { requireUser } from "@/lib/auth";
import { db, must } from "@/lib/supabase/admin";
import { SCENARIOS } from "@/lib/scenarios";
import type { PromptExerciseRow } from "@/lib/types";
import { PromptExerciseClient, type HistoryItem } from "./prompt-exercise-client";

export const dynamic = "force-dynamic";

export default async function PromptExercisePage() {
  const user = await requireUser("student");
  const rows = (must(
    await db().from("prompt_exercises").select("*").eq("user_id", user.id).order("submitted_at", { ascending: false }).limit(20),
    "Geçmiş okunamadı"
  ) ?? []) as PromptExerciseRow[];
  const history: HistoryItem[] = rows.map((r) => ({
    id: r.id,
    scenario: r.scenario,
    prompt_text: r.prompt_text,
    ai_score: r.ai_score,
    submitted_at: r.submitted_at,
    analysis: r.ai_analysis,
  }));

  return (
    <PageShell user={user}>
      <PromptExerciseClient scenarios={SCENARIOS} history={history} />
    </PageShell>
  );
}
