import { notFound, redirect } from "next/navigation";
import { PageShell } from "@/components/app-header";
import { requireUser } from "@/lib/auth";
import { getModulesForStudent, getPretest } from "@/lib/learning";
import { currentQuestion, toPublicQuestion } from "@/lib/module-question";
import { ModuleFlow } from "./module-flow";

export const dynamic = "force-dynamic";

export default async function ModulePage({ params }: { params: { id: string } }) {
  const user = await requireUser("student");
  if (!(await getPretest(user.id))) redirect("/pretest");

  const modules = await getModulesForStudent(user.id);
  const idx = modules.findIndex((m) => m.id === Number(params.id));
  if (idx === -1) notFound();
  const mod = modules[idx];
  if (mod.status === "locked") redirect("/dashboard");

  const q = await currentQuestion(user.id, mod.id);

  return (
    <PageShell user={user}>
      <ModuleFlow
        module={{
          id: mod.id,
          title: mod.title,
          description: mod.description,
          content_text: mod.content_text,
          steps: mod.steps ?? [],
          video_url: mod.video_url,
          completed: mod.status === "completed",
        }}
        position={{ index: idx + 1, total: modules.length }}
        initialQuestion={q ? toPublicQuestion(q) : null}
      />
    </PageShell>
  );
}
