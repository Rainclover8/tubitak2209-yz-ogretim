import { redirect } from "next/navigation";
import { PageShell } from "@/components/app-header";
import { requireUser } from "@/lib/auth";
import { getPretest } from "@/lib/learning";
import { PRETEST, publicQuestions } from "@/lib/tests";
import { PretestClient } from "./pretest-client";

export const dynamic = "force-dynamic";

export default async function PretestPage() {
  const user = await requireUser("student");
  if (await getPretest(user.id)) redirect("/dashboard");
  return (
    <PageShell user={user}>
      <PretestClient questions={publicQuestions(PRETEST)} />
    </PageShell>
  );
}
