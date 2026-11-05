import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase/server";
import { db } from "@/lib/supabase/admin";
import type { Profile, Role } from "@/lib/types";

export type { Role };
export type SessionUser = { id: string; name: string; email: string; role: Role };

/**
 * Oturumdaki kullanıcıyı Supabase Auth sunucusunda doğrular (getUser — çerezdeki
 * token'a körü körüne güvenmez) ve rolünü profiles tablosundan okur.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  const supabase = createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await db().from("profiles").select("*").eq("id", user.id).maybeSingle<Profile>();
  if (!profile) return null;
  return { id: profile.id, name: profile.full_name, email: profile.email, role: profile.role };
}

export const homeFor = (role: Role) => (role === "teacher" ? "/teacher" : "/dashboard");

/** Sunucu bileşenlerinde: giriş ve rol kontrolü, aksi halde yönlendirme. */
export async function requireUser(role?: Role): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (role && user.role !== role) redirect(homeFor(user.role));
  return user;
}

/** API rotalarında: yetkisizse null döner. */
export async function apiUser(role?: Role): Promise<SessionUser | null> {
  const user = await getSessionUser();
  if (!user) return null;
  if (role && user.role !== role) return null;
  return user;
}
