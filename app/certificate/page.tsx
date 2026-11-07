import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { getPosttest, getPretest } from "@/lib/learning";
import { POSTTEST } from "@/lib/tests";
import { CertificateView } from "./certificate-view";

export const dynamic = "force-dynamic";
export const metadata = { title: "Başarı Belgesi | Hendek MYO" };

export default async function CertificatePage() {
  const user = await requireUser("student");
  const [pre, post] = await Promise.all([getPretest(user.id), getPosttest(user.id)]);
  if (!pre || !post) redirect("/posttest");

  const [{ data: best }, { count: moduleCount }] = await Promise.all([
    db().from("prompt_exercises").select("ai_score").eq("user_id", user.id).order("ai_score", { ascending: false }).limit(1).maybeSingle(),
    db().from("student_progress").select("module_id", { count: "exact", head: true }).eq("user_id", user.id).eq("is_completed", true),
  ]);

  const takenAt = new Date(post.taken_at);
  // Belge no: kullanıcı kimliğinin ilk 8 karakteri + yıl (tahmin edilemez, kişiyi açık etmez)
  const certNo = `HMYO-YZ-${takenAt.getUTCFullYear()}-${user.id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;

  return (
    <CertificateView
      name={user.name}
      pre={pre.score}
      post={post.score}
      total={POSTTEST.length}
      modules={moduleCount ?? 0}
      bestPrompt={(best as { ai_score: number | null } | null)?.ai_score ?? null}
      date={takenAt.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" })}
      certNo={certNo}
    />
  );
}
