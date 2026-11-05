import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

let admin: SupabaseClient | null = null;

/**
 * service_role anahtarlı istemci — RLS'yi atlar. YALNIZCA sunucuda ve kullanıcı
 * oturumu/rolü doğrulandıktan sonra kullanılmalıdır. İstemci bileşenlerine import etmeyin.
 */
export function db(): SupabaseClient {
  if (typeof window !== "undefined") throw new Error("Yönetici istemcisi tarayıcıda kullanılamaz.");
  admin ??= createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return admin;
}

/** Supabase hatasını fırlatır, veriyi döndürür. */
export function must<T>(res: { data: T; error: { message: string } | null }, context: string): T {
  if (res.error) throw new Error(`${context}: ${res.error.message}`);
  return res.data;
}
