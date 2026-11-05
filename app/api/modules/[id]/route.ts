import { NextResponse } from "next/server";
import { apiUser } from "@/lib/auth";
import { forbidden, notFound, unauthorized } from "@/lib/api";
import { getModulesForStudent } from "@/lib/learning";
import { currentQuestion, toPublicQuestion } from "@/lib/module-question";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Modül içeriği + sıradaki doğrulama sorusu (doğru cevap olmadan). */
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const user = await apiUser("student");
  if (!user) return unauthorized();
  const id = Number(params.id);
  const mod = getModulesForStudent(user.id).find((m) => m.id === id);
  if (!mod) return notFound("Modül bulunamadı.");
  if (mod.status === "locked") return forbidden("Bu modül henüz kilitli.");
  const q = currentQuestion(user.id, id);
  return NextResponse.json({ module: mod, question: q ? toPublicQuestion(q) : null });
}
