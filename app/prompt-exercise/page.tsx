import { PageShell } from "@/components/app-header";
import { requireUser } from "@/lib/auth";
import { getDb, type PromptExerciseRow } from "@/lib/db";
import { SCENARIOS } from "@/lib/scenarios";
import { PromptExerciseClient, type HistoryItem } from "./prompt-exercise-client";

export const dynamic = "force-dynamic";

export default async function PromptExercisePage() {
  const user = await requireUser("student");
  const rows = getDb()
    .prepare("SELECT * FROM prompt_exercises WHERE user_id = ? ORDER BY id DESC LIMIT 20")
    .all(user.id) as PromptExerciseRow[];
  const history: HistoryItem[] = rows.map((r) => ({
    id: r.id,
    scenario: r.scenario,
    prompt_text: r.prompt_text,
    ai_score: r.ai_score,
    submitted_at: r.submitted_at,
    analysis: r.ai_analysis ? JSON.parse(r.ai_analysis) : null,
  }));

  return (
    <PageShell user={user}>
      <PromptExerciseClient scenarios={SCENARIOS} history={history} />
    </PageShell>
  );
}
