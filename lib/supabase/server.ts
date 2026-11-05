import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { env } from "@/lib/env";
import { AUTH_COOKIE_OPTIONS } from "./cookie-options";

/** Oturum çerezlerini okuyan/yazan Supabase istemcisi (sunucu bileşenleri, server action'lar, route handler'lar). */
export function createSupabaseServer() {
  const cookieStore = cookies();
  return createServerClient(env.supabaseUrl, env.supabaseAnonKey, {
    cookieOptions: AUTH_COOKIE_OPTIONS,
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, { ...options, ...AUTH_COOKIE_OPTIONS })
          );
        } catch {
          // Sunucu bileşeninden çağrıldığında çerez yazılamaz; middleware oturumu yeniler.
        }
      },
    },
  });
}
