import { cache } from "react";
import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase/server";
import { db } from "@/lib/supabase/admin";
import type { Profile, Role } from "@/lib/types";

export type { Role };
export type SessionUser = { id: string; name: string; email: string; role: Role };

/**
 * Oturumdaki kullanıcıyı doğrular ve rolünü profiles tablosundan okur.
 * getClaims(): JWT imzasını Supabase'in açık anahtarıyla (JWKS, önbellekli) yerelde doğrular —
 * her istekte Auth sunucusuna gitmez. Çerezdeki token'a körü körüne güvenmez (getSession'dan farkı).
 * cache(): aynı istek içinde birden çok çağrılırsa tek sefer çalışır.
 */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const supabase = createSupabaseServer();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (error || !userId) return null;

  const { data: profile } = await db().from("profiles").select("*").eq("id", userId).maybeSingle<Profile>();
  if (!profile) return null;
  return { id: profile.id, name: profile.full_name, email: profile.email, role: profile.role };
});

export const homeFor = (role: Role) => (role === "student" ? "/dashboard" : "/teacher");

/** Admin her rolün sayfasına erişebilir (öğrenci ekranlarını deneyebilir, öğretmen panelini görür). */
const allowed = (user: SessionUser, role?: Role) => !role || user.role === role || user.role === "admin";

/** Sunucu bileşenlerinde: giriş ve rol kontrolü, aksi halde yönlendirme. */
export async function requireUser(role?: Role): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!allowed(user, role)) redirect(homeFor(user.role));
  return user;
}

/** API rotalarında: yetkisizse null döner. */
export async function apiUser(role?: Role): Promise<SessionUser | null> {
  const user = await getSessionUser();
  if (!user) return null;
  if (!allowed(user, role)) return null;
  return user;
}
