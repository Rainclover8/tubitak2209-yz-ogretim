"use server";

import { revalidatePath } from "next/cache";
import { apiUser } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";

export type TeacherFormState = { error?: string; success?: string } | null;

const normalize = (raw: string) => {
  const v = raw.trim().toLowerCase();
  return v && !v.includes("@") ? `${v}@subu.edu.tr` : v;
};

/** Öğretmen yetkisi ver: e-postayı listeye ekler; hesabı varsa rolünü hemen öğretmen yapar. Yalnızca öğretmenler çağırabilir. */
export async function addTeacher(_prev: TeacherFormState, form: FormData): Promise<TeacherFormState> {
  const me = await apiUser("teacher");
  if (!me) return { error: "Bu işlem için öğretmen olarak giriş yapmalısınız." };
  const email = normalize(String(form.get("email") ?? ""));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Geçerli bir e-posta adresi yazın." };

  const { data: domains } = await db().from("allowed_email_domains").select("domain");
  const domain = email.split("@")[1];
  if (!(domains ?? []).some(({ domain: d }: { domain: string }) => domain === d || domain.endsWith("." + d)))
    return { error: "Yalnızca okul e-posta adresleri öğretmen yapılabilir." };

  const { error } = await db().from("teacher_emails").upsert({ email, added_by: me.id }, { onConflict: "email" });
  if (error) return { error: "Kaydedilemedi. (Veritabanında teacher_emails tablosu var mı?)" };
  const { data: updated } = await db().from("profiles").update({ role: "teacher" }).eq("email", email).select("id");
  revalidatePath("/teacher");
  return {
    success: updated?.length
      ? `${email} artık öğretmen. Bir sonraki girişinde öğretmen paneli açılır.`
      : `${email} eklendi. Bu adresle kayıt olunca hesap otomatik olarak öğretmen olur.`,
  };
}

/** Öğretmen yetkisini kaldır (kendi yetkisini kaldıramaz; son öğretmen kaldırılamaz). */
export async function removeTeacher(form: FormData): Promise<void> {
  const me = await apiUser("teacher");
  if (!me) return;
  const email = String(form.get("email") ?? "").toLowerCase();
  if (!email || email === me.email.toLowerCase()) return;
  const { count } = await db().from("profiles").select("id", { count: "exact", head: true }).eq("role", "teacher");
  if ((count ?? 0) <= 1) return;
  await db().from("teacher_emails").delete().eq("email", email);
  await db().from("profiles").update({ role: "student" }).eq("email", email);
  revalidatePath("/teacher");
}
